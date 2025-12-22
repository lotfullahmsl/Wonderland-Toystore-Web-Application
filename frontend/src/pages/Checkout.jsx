import { ArrowLeft, ArrowRight, Check, CreditCard, Lock, MapPin, Package, Truck, User } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import api from '../services/api';

const Checkout = () => {
    const navigate = useNavigate();
    const { user, isAuthenticated } = useAuth();
    const { cartItems, getCartTotals, clearCart } = useCart();
    const [currentStep, setCurrentStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [orderPlaced, setOrderPlaced] = useState(false);
    const [orderNumber, setOrderNumber] = useState('');
    const [orderSummary, setOrderSummary] = useState(null); // Store order details for confirmation screen

    // Form data
    const [shippingInfo, setShippingInfo] = useState({
        fullName: user?.name || '',
        email: user?.email || '',
        phone: '',
        address: '',
        city: '',
        state: '',
        zipCode: '',
        country: 'United States'
    });

    const [deliveryMethod, setDeliveryMethod] = useState('standard');
    const [paymentMethod, setPaymentMethod] = useState('card');
    const [cardInfo, setCardInfo] = useState({
        cardNumber: '',
        cardName: '',
        expiryDate: '',
        cvv: ''
    });

    const [promoCode, setPromoCode] = useState('');
    const [appliedPromo, setAppliedPromo] = useState(null);
    const [promoError, setPromoError] = useState('');
    const [giftMessage, setGiftMessage] = useState('');
    const [giftWrap, setGiftWrap] = useState(false);
    const [agreeTerms, setAgreeTerms] = useState(false);

    useEffect(() => {
        if (!isAuthenticated) {
            navigate('/login');
            return;
        }
        if (cartItems.length === 0 && !orderPlaced) {
            navigate('/cart');
        }
    }, [isAuthenticated, cartItems, orderPlaced]);

    // Calculate totals
    const { subtotal, tierDiscount: tierDiscountAmount, tierPercentage, tierName } = getCartTotals();

    // Calculate delivery charge based on method and subtotal
    const calculateDeliveryCharge = () => {
        if (deliveryMethod === 'standard') {
            // Standard: Free if subtotal >= $50, otherwise $5.99
            return subtotal >= 50 ? 0 : 5.99;
        } else if (deliveryMethod === 'express') {
            return 10;
        } else if (deliveryMethod === 'nextDay') {
            return 20;
        }
        return 0;
    };

    const deliveryCharge = calculateDeliveryCharge();
    const giftWrapCharge = giftWrap ? 5 : 0;
    const promoDiscount = appliedPromo
        ? appliedPromo.type === 'percentage'
            ? (subtotal * appliedPromo.discount) / 100
            : appliedPromo.discount
        : 0;
    const tierDiscountValue = tierDiscountAmount || 0;
    const tax = (subtotal - promoDiscount - tierDiscountValue) * 0.08; // 8% tax on subtotal after discounts
    const total = subtotal - promoDiscount - tierDiscountValue + deliveryCharge + giftWrapCharge + tax;

    const applyPromoCode = async () => {
        setPromoError('');
        setLoading(true);

        try {
            // Call backend API to validate promo code
            const response = await api.post('/promo-codes/validate', {
                code: promoCode,
                cart_items: cartItems.map(item => ({
                    toy_id: item.toy_id,
                    price: item.toy?.price || item.price || 0,
                    quantity: item.quantity
                }))
            });

            if (response.data.success) {
                const promoData = response.data.data;
                setAppliedPromo({
                    code: promoData.code,
                    discount: promoData.discount_percentage,
                    type: 'percentage',
                    promo_id: promoData.promo_id,
                    category_id: promoData.category_id
                });
                setPromoCode('');
            }
        } catch (error) {
            console.error('Promo validation error:', error);
            setPromoError(error.response?.data?.message || 'Invalid or expired promo code');
        } finally {
            setLoading(false);
        }
    };

    const removePromo = () => {
        setAppliedPromo(null);
    };

    const validateStep1 = () => {
        const { fullName, email, phone, address, city, state, zipCode } = shippingInfo;
        if (!fullName || !email || !phone || !address || !city || !state || !zipCode) {
            alert('Please fill in all shipping information fields');
            return false;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            alert('Please enter a valid email address');
            return false;
        }
        return true;
    };

    const validateStep3 = () => {
        if (paymentMethod === 'card') {
            const { cardNumber, cardName, expiryDate, cvv } = cardInfo;
            if (!cardNumber || !cardName || !expiryDate || !cvv) {
                alert('Please fill in all card information');
                return false;
            }
            if (cardNumber.replace(/\s/g, '').length !== 16) {
                alert('Please enter a valid 16-digit card number');
                return false;
            }
            if (cvv.length !== 3) {
                alert('Please enter a valid 3-digit CVV');
                return false;
            }
        }
        if (!agreeTerms) {
            alert('Please agree to the Terms & Conditions');
            return false;
        }
        return true;
    };

    const handleNextStep = () => {
        if (currentStep === 1 && !validateStep1()) return;
        if (currentStep < 3) {
            setCurrentStep(currentStep + 1);
        }
    };

    const handlePreviousStep = () => {
        if (currentStep > 1) {
            setCurrentStep(currentStep - 1);
        }
    };

    const handlePlaceOrder = async () => {
        if (!validateStep3()) return;

        setLoading(true);
        try {
            // Prepare order data
            const orderData = {
                shipping_address: `${shippingInfo.fullName}, ${shippingInfo.address}, ${shippingInfo.city}, ${shippingInfo.state} ${shippingInfo.zipCode}, ${shippingInfo.country}`,
                phone: shippingInfo.phone,
                email: shippingInfo.email,
                total_amount: total,
                subtotal: subtotal,
                promo_discount: promoDiscount,
                loyalty_discount: tierDiscountValue,
                promo_code_used: appliedPromo?.code || null,
                delivery_method: deliveryMethod,
                delivery_charge: deliveryCharge,
                gift_wrap: giftWrap,
                gift_wrap_charge: giftWrapCharge,
                gift_message: giftMessage || null,
                payment_method: paymentMethod,
                tax: tax
            };

            // Call checkout API
            const response = await api.post('/orders/checkout', orderData);

            console.log('Checkout response:', response.data);

            // Get order number from response
            // Backend returns: { success: true, message: "...", data: { order_id, ... } }
            const orderId = response.data.data?.order_id || response.data.order_id || 'WL' + Date.now().toString().slice(-8);
            setOrderNumber(orderId);

            // Save order summary for confirmation screen (before clearing cart)
            setOrderSummary({
                subtotal,
                deliveryCharge,
                deliveryMethod,
                tax,
                total,
                promoDiscount,
                appliedPromo,
                tierDiscountValue,
                tierPercentage,
                tierName,
                giftWrap,
                giftWrapCharge
            });

            // Clear cart and show success
            await clearCart();
            setOrderPlaced(true);
        } catch (error) {
            console.error('Error placing order:', error);
            alert(error.response?.data?.message || 'Failed to place order. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const formatCardNumber = (value) => {
        const cleaned = value.replace(/\s/g, '');
        const chunks = cleaned.match(/.{1,4}/g);
        return chunks ? chunks.join(' ') : cleaned;
    };

    const handleCardNumberChange = (e) => {
        const value = e.target.value.replace(/\s/g, '');
        if (/^\d*$/.test(value) && value.length <= 16) {
            setCardInfo({ ...cardInfo, cardNumber: formatCardNumber(value) });
        }
    };

    const handleExpiryChange = (e) => {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length >= 2) {
            value = value.slice(0, 2) + '/' + value.slice(2, 4);
        }
        if (value.length <= 5) {
            setCardInfo({ ...cardInfo, expiryDate: value });
        }
    };

    const handleCVVChange = (e) => {
        const value = e.target.value.replace(/\D/g, '');
        if (value.length <= 3) {
            setCardInfo({ ...cardInfo, cvv: value });
        }
    };

    // Order Confirmation Screen
    if (orderPlaced) {
        return (
            <div style={{ fontFamily: 'Fredoka, sans-serif', minHeight: '100vh', background: '#FFF9F0', padding: '40px 20px' }}>
                <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                    {/* Success Animation */}
                    <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                        <div style={{
                            width: '120px',
                            height: '120px',
                            margin: '0 auto 24px',
                            background: 'linear-gradient(135deg, #48BB78, #68D391)',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            animation: 'scaleIn 0.5s ease-out'
                        }}>
                            <Check size={60} color="white" strokeWidth={3} />
                        </div>
                        <h1 style={{ fontSize: '42px', fontWeight: 'bold', color: '#2D3748', marginBottom: '16px' }}>
                            Order Placed Successfully! 🎉
                        </h1>
                        <p style={{ fontSize: '18px', color: '#4A5568', marginBottom: '32px' }}>
                            Thank you for your order! We've sent a confirmation email to {shippingInfo.email}
                        </p>
                    </div>

                    {/* Order Details Card */}
                    <div style={{
                        background: 'white',
                        borderRadius: '25px',
                        padding: '40px',
                        border: '4px solid #FFF9F0',
                        boxShadow: '0 8px 0px rgba(0,0,0,0.08)',
                        marginBottom: '32px'
                    }}>
                        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                            <div style={{ fontSize: '16px', color: '#718096', marginBottom: '8px' }}>Order Number</div>
                            <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#E53E3E', letterSpacing: '2px' }}>
                                {orderNumber}
                            </div>
                        </div>

                        <div style={{ height: '2px', background: '#FFE5E5', marginBottom: '32px' }} />

                        {/* Order Summary */}
                        <div style={{ marginBottom: '32px' }}>
                            <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: '#2D3748', marginBottom: '16px' }}>
                                Order Summary
                            </h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ color: '#4A5568' }}>Subtotal</span>
                                    <span style={{ fontWeight: '600' }}>${orderSummary?.subtotal?.toFixed(2) || '0.00'}</span>
                                </div>
                                {orderSummary?.appliedPromo && (
                                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <span style={{ color: '#48BB78' }}>Discount ({orderSummary.appliedPromo.code})</span>
                                        <span style={{ fontWeight: '600', color: '#48BB78' }}>-${orderSummary.promoDiscount?.toFixed(2) || '0.00'}</span>
                                    </div>
                                )}
                                {orderSummary?.tierDiscountValue > 0 && (
                                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <span style={{ color: '#805AD5' }}>Loyalty Discount ({orderSummary.tierPercentage}% {orderSummary.tierName})</span>
                                        <span style={{ fontWeight: '600', color: '#805AD5' }}>-${orderSummary.tierDiscountValue?.toFixed(2) || '0.00'}</span>
                                    </div>
                                )}
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ color: '#4A5568' }}>Delivery</span>
                                    <span style={{ fontWeight: '600' }}>${orderSummary?.deliveryCharge?.toFixed(2) || '0.00'}</span>
                                </div>
                                {orderSummary?.giftWrap && (
                                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <span style={{ color: '#4A5568' }}>Gift Wrapping</span>
                                        <span style={{ fontWeight: '600' }}>${orderSummary.giftWrapCharge?.toFixed(2) || '0.00'}</span>
                                    </div>
                                )}
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ color: '#4A5568' }}>Tax</span>
                                    <span style={{ fontWeight: '600' }}>${orderSummary?.tax?.toFixed(2) || '0.00'}</span>
                                </div>
                                <div style={{ height: '1px', background: '#E2E8F0', margin: '8px 0' }} />
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ fontSize: '18px', fontWeight: 'bold', color: '#2D3748' }}>Total</span>
                                    <span style={{ fontSize: '24px', fontWeight: 'bold', color: '#E53E3E' }}>${orderSummary?.total?.toFixed(2) || '0.00'}</span>
                                </div>
                            </div>
                        </div>

                        {/* Shipping Info */}
                        <div style={{ marginBottom: '32px' }}>
                            <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: '#2D3748', marginBottom: '16px' }}>
                                Shipping Address
                            </h3>
                            <div style={{ color: '#4A5568', lineHeight: '1.8' }}>
                                <div style={{ fontWeight: '600', color: '#2D3748' }}>{shippingInfo.fullName}</div>
                                <div>{shippingInfo.address}</div>
                                <div>{shippingInfo.city}, {shippingInfo.state} {shippingInfo.zipCode}</div>
                                <div>{shippingInfo.country}</div>
                                <div style={{ marginTop: '8px' }}>Phone: {shippingInfo.phone}</div>
                            </div>
                        </div>

                        {/* Estimated Delivery */}
                        <div style={{
                            background: '#E6F7EE',
                            border: '2px solid #48BB78',
                            borderRadius: '15px',
                            padding: '20px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '16px'
                        }}>
                            <Truck size={32} color="#48BB78" />
                            <div>
                                <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#2D3748' }}>
                                    Estimated Delivery
                                </div>
                                <div style={{ fontSize: '14px', color: '#4A5568' }}>
                                    {orderSummary?.deliveryMethod === 'standard' && '5-7 business days'}
                                    {orderSummary?.deliveryMethod === 'express' && '2-3 business days'}
                                    {orderSummary?.deliveryMethod === 'nextDay' && 'Next business day'}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
                        <button
                            onClick={() => navigate('/orders')}
                            style={{
                                background: 'linear-gradient(135deg, #E53E3E, #FF6B47)',
                                color: 'white',
                                border: 'none',
                                padding: '16px 32px',
                                borderRadius: '50px',
                                fontSize: '16px',
                                fontWeight: 'bold',
                                cursor: 'pointer',
                                boxShadow: '0 6px 0px #C53030',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px'
                            }}
                        >
                            <Package size={20} />
                            Track Order
                        </button>
                        <button
                            onClick={() => navigate('/products')}
                            style={{
                                background: 'white',
                                color: '#E53E3E',
                                border: '3px solid #E53E3E',
                                padding: '16px 32px',
                                borderRadius: '50px',
                                fontSize: '16px',
                                fontWeight: 'bold',
                                cursor: 'pointer'
                            }}
                        >
                            Continue Shopping
                        </button>
                    </div>
                </div>
                <style>{`
                    @keyframes scaleIn {
                        0% { transform: scale(0); opacity: 0; }
                        50% { transform: scale(1.1); }
                        100% { transform: scale(1); opacity: 1; }
                    }
                `}</style>
            </div>
        );
    }

    // Main Checkout Screen
    const steps = [
        { number: 1, title: 'Shipping', icon: MapPin },
        { number: 2, title: 'Delivery', icon: Truck },
        { number: 3, title: 'Payment', icon: CreditCard }
    ];

    return (
        <div style={{ fontFamily: 'Fredoka, sans-serif', minHeight: '100vh', background: '#FFF9F0' }}>
            {/* Header */}
            <div style={{ background: 'linear-gradient(135deg, #E53E3E 0%, #FF6B47 100%)', padding: '40px 20px', color: 'white' }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                    <button
                        onClick={() => navigate('/cart')}
                        style={{
                            background: 'none',
                            border: 'none',
                            color: 'white',
                            fontSize: '16px',
                            fontWeight: '600',
                            cursor: 'pointer',
                            marginBottom: '20px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px'
                        }}
                    >
                        <ArrowLeft size={20} />
                        Back to Cart
                    </button>
                    <h1 style={{ fontSize: '42px', fontWeight: 'bold', marginBottom: '8px' }}>
                        Checkout 🛒
                    </h1>
                    <p style={{ fontSize: '18px', opacity: 0.9 }}>
                        Complete your order in just a few steps
                    </p>
                </div>
            </div>

            {/* Progress Indicator */}
            <div style={{ background: 'white', borderBottom: '2px solid #FFE5E5', padding: '32px 20px' }}>
                <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative' }}>
                        {/* Progress Line */}
                        <div style={{
                            position: 'absolute',
                            top: '24px',
                            left: '10%',
                            right: '10%',
                            height: '4px',
                            background: '#E2E8F0',
                            zIndex: 0
                        }}>
                            <div style={{
                                height: '100%',
                                width: `${((currentStep - 1) / (steps.length - 1)) * 100}%`,
                                background: 'linear-gradient(135deg, #E53E3E, #FF6B47)',
                                transition: 'width 0.3s ease'
                            }} />
                        </div>

                        {/* Steps */}
                        {steps.map((step) => {
                            const StepIcon = step.icon;
                            const isActive = currentStep === step.number;
                            const isCompleted = currentStep > step.number;

                            return (
                                <div key={step.number} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative', zIndex: 1 }}>
                                    <div style={{
                                        width: '48px',
                                        height: '48px',
                                        borderRadius: '50%',
                                        background: isCompleted ? 'linear-gradient(135deg, #48BB78, #68D391)' :
                                            isActive ? 'linear-gradient(135deg, #E53E3E, #FF6B47)' : 'white',
                                        border: isActive || isCompleted ? 'none' : '3px solid #E2E8F0',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        marginBottom: '12px',
                                        transition: 'all 0.3s ease'
                                    }}>
                                        {isCompleted ? (
                                            <Check size={24} color="white" strokeWidth={3} />
                                        ) : (
                                            <StepIcon size={24} color={isActive ? 'white' : '#CBD5E0'} />
                                        )}
                                    </div>
                                    <div style={{
                                        fontSize: '14px',
                                        fontWeight: isActive ? 'bold' : '600',
                                        color: isActive ? '#E53E3E' : isCompleted ? '#48BB78' : '#A0AEC0'
                                    }}>
                                        {step.title}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 20px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 400px', gap: '32px' }}>
                    {/* Left: Form Steps */}
                    <div>
                        {/* Step 1: Shipping Information */}
                        {currentStep === 1 && (
                            <div style={{
                                background: 'white',
                                borderRadius: '25px',
                                padding: '40px',
                                border: '4px solid #FFF9F0',
                                boxShadow: '0 8px 0px rgba(0,0,0,0.08)'
                            }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px' }}>
                                    <div style={{
                                        width: '48px',
                                        height: '48px',
                                        borderRadius: '50%',
                                        background: 'linear-gradient(135deg, #E53E3E, #FF6B47)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center'
                                    }}>
                                        <MapPin size={24} color="white" />
                                    </div>
                                    <h2 style={{ fontSize: '28px', fontWeight: 'bold', color: '#2D3748' }}>
                                        Shipping Information
                                    </h2>
                                </div>

                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                                    <div style={{ gridColumn: '1 / -1' }}>
                                        <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#2D3748', marginBottom: '8px' }}>
                                            Full Name *
                                        </label>
                                        <div style={{ position: 'relative' }}>
                                            <User size={20} color="#A0AEC0" style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' }} />
                                            <input
                                                type="text"
                                                value={shippingInfo.fullName}
                                                onChange={(e) => setShippingInfo({ ...shippingInfo, fullName: e.target.value })}
                                                placeholder="John Doe"
                                                style={{
                                                    width: '100%',
                                                    padding: '14px 14px 14px 48px',
                                                    border: '2px solid #E2E8F0',
                                                    borderRadius: '15px',
                                                    fontSize: '16px',
                                                    fontFamily: 'Fredoka, sans-serif',
                                                    outline: 'none'
                                                }}
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#2D3748', marginBottom: '8px' }}>
                                            Email Address *
                                        </label>
                                        <input
                                            type="email"
                                            value={shippingInfo.email}
                                            onChange={(e) => setShippingInfo({ ...shippingInfo, email: e.target.value })}
                                            placeholder="john@example.com"
                                            style={{
                                                width: '100%',
                                                padding: '14px',
                                                border: '2px solid #E2E8F0',
                                                borderRadius: '15px',
                                                fontSize: '16px',
                                                fontFamily: 'Fredoka, sans-serif',
                                                outline: 'none'
                                            }}
                                        />
                                    </div>

                                    <div>
                                        <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#2D3748', marginBottom: '8px' }}>
                                            Phone Number *
                                        </label>
                                        <input
                                            type="tel"
                                            value={shippingInfo.phone}
                                            onChange={(e) => setShippingInfo({ ...shippingInfo, phone: e.target.value })}
                                            placeholder="(555) 123-4567"
                                            style={{
                                                width: '100%',
                                                padding: '14px',
                                                border: '2px solid #E2E8F0',
                                                borderRadius: '15px',
                                                fontSize: '16px',
                                                fontFamily: 'Fredoka, sans-serif',
                                                outline: 'none'
                                            }}
                                        />
                                    </div>

                                    <div style={{ gridColumn: '1 / -1' }}>
                                        <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#2D3748', marginBottom: '8px' }}>
                                            Street Address *
                                        </label>
                                        <input
                                            type="text"
                                            value={shippingInfo.address}
                                            onChange={(e) => setShippingInfo({ ...shippingInfo, address: e.target.value })}
                                            placeholder="123 Main Street, Apt 4B"
                                            style={{
                                                width: '100%',
                                                padding: '14px',
                                                border: '2px solid #E2E8F0',
                                                borderRadius: '15px',
                                                fontSize: '16px',
                                                fontFamily: 'Fredoka, sans-serif',
                                                outline: 'none'
                                            }}
                                        />
                                    </div>

                                    <div>
                                        <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#2D3748', marginBottom: '8px' }}>
                                            City *
                                        </label>
                                        <input
                                            type="text"
                                            value={shippingInfo.city}
                                            onChange={(e) => setShippingInfo({ ...shippingInfo, city: e.target.value })}
                                            placeholder="New York"
                                            style={{
                                                width: '100%',
                                                padding: '14px',
                                                border: '2px solid #E2E8F0',
                                                borderRadius: '15px',
                                                fontSize: '16px',
                                                fontFamily: 'Fredoka, sans-serif',
                                                outline: 'none'
                                            }}
                                        />
                                    </div>

                                    <div>
                                        <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#2D3748', marginBottom: '8px' }}>
                                            State *
                                        </label>
                                        <input
                                            type="text"
                                            value={shippingInfo.state}
                                            onChange={(e) => setShippingInfo({ ...shippingInfo, state: e.target.value })}
                                            placeholder="NY"
                                            style={{
                                                width: '100%',
                                                padding: '14px',
                                                border: '2px solid #E2E8F0',
                                                borderRadius: '15px',
                                                fontSize: '16px',
                                                fontFamily: 'Fredoka, sans-serif',
                                                outline: 'none'
                                            }}
                                        />
                                    </div>

                                    <div>
                                        <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#2D3748', marginBottom: '8px' }}>
                                            ZIP Code *
                                        </label>
                                        <input
                                            type="text"
                                            value={shippingInfo.zipCode}
                                            onChange={(e) => setShippingInfo({ ...shippingInfo, zipCode: e.target.value })}
                                            placeholder="10001"
                                            style={{
                                                width: '100%',
                                                padding: '14px',
                                                border: '2px solid #E2E8F0',
                                                borderRadius: '15px',
                                                fontSize: '16px',
                                                fontFamily: 'Fredoka, sans-serif',
                                                outline: 'none'
                                            }}
                                        />
                                    </div>

                                    <div>
                                        <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#2D3748', marginBottom: '8px' }}>
                                            Country *
                                        </label>
                                        <select
                                            value={shippingInfo.country}
                                            onChange={(e) => setShippingInfo({ ...shippingInfo, country: e.target.value })}
                                            style={{
                                                width: '100%',
                                                padding: '14px',
                                                border: '2px solid #E2E8F0',
                                                borderRadius: '15px',
                                                fontSize: '16px',
                                                fontFamily: 'Fredoka, sans-serif',
                                                outline: 'none',
                                                cursor: 'pointer'
                                            }}
                                        >
                                            <option>United States</option>
                                            <option>Canada</option>
                                            <option>United Kingdom</option>
                                            <option>Australia</option>
                                        </select>
                                    </div>
                                </div>

                                <button
                                    onClick={handleNextStep}
                                    style={{
                                        width: '100%',
                                        marginTop: '32px',
                                        background: 'linear-gradient(135deg, #E53E3E, #FF6B47)',
                                        color: 'white',
                                        border: 'none',
                                        padding: '18px 32px',
                                        borderRadius: '50px',
                                        fontSize: '18px',
                                        fontWeight: 'bold',
                                        cursor: 'pointer',
                                        boxShadow: '0 6px 0px #C53030',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        gap: '12px'
                                    }}
                                >
                                    Continue to Delivery
                                    <ArrowRight size={22} />
                                </button>
                            </div>
                        )}

                        {/* Step 2: Delivery Method */}
                        {currentStep === 2 && (
                            <div style={{
                                background: 'white',
                                borderRadius: '25px',
                                padding: '40px',
                                border: '4px solid #FFF9F0',
                                boxShadow: '0 8px 0px rgba(0,0,0,0.08)'
                            }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px' }}>
                                    <div style={{
                                        width: '48px',
                                        height: '48px',
                                        borderRadius: '50%',
                                        background: 'linear-gradient(135deg, #E53E3E, #FF6B47)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center'
                                    }}>
                                        <Truck size={24} color="white" />
                                    </div>
                                    <h2 style={{ fontSize: '28px', fontWeight: 'bold', color: '#2D3748' }}>
                                        Delivery Method
                                    </h2>
                                </div>

                                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '32px' }}>
                                    {[
                                        { id: 'standard', name: 'Standard Delivery', time: '5-7 business days', price: 0, icon: '📦' },
                                        { id: 'express', name: 'Express Delivery', time: '2-3 business days', price: 10, icon: '⚡' },
                                        { id: 'nextDay', name: 'Next Day Delivery', time: 'Next business day', price: 20, icon: '🚀' }
                                    ].map((method) => (
                                        <div
                                            key={method.id}
                                            onClick={() => setDeliveryMethod(method.id)}
                                            style={{
                                                padding: '24px',
                                                border: deliveryMethod === method.id ? '3px solid #E53E3E' : '3px solid #E2E8F0',
                                                borderRadius: '20px',
                                                cursor: 'pointer',
                                                background: deliveryMethod === method.id ? '#FFE5E5' : 'white',
                                                transition: 'all 0.3s ease',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'space-between'
                                            }}
                                        >
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                                                <div style={{ fontSize: '32px' }}>{method.icon}</div>
                                                <div>
                                                    <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#2D3748', marginBottom: '4px' }}>
                                                        {method.name}
                                                    </div>
                                                    <div style={{ fontSize: '14px', color: '#718096' }}>
                                                        {method.time}
                                                        {method.id === 'standard' && subtotal < 50 && ' • Free over $50'}
                                                    </div>
                                                </div>
                                            </div>
                                            <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#E53E3E' }}>
                                                {method.id === 'standard'
                                                    ? (subtotal >= 50 ? 'FREE' : '$5.99')
                                                    : `$${method.price}`}
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Gift Options */}
                                <div style={{
                                    background: '#FFF9F0',
                                    borderRadius: '20px',
                                    padding: '24px',
                                    marginBottom: '32px'
                                }}>
                                    <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#2D3748', marginBottom: '16px' }}>
                                        Gift Options 🎁
                                    </h3>
                                    <label style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px', cursor: 'pointer' }}>
                                        <input
                                            type="checkbox"
                                            checked={giftWrap}
                                            onChange={(e) => setGiftWrap(e.target.checked)}
                                            style={{ width: '20px', height: '20px', cursor: 'pointer' }}
                                        />
                                        <span style={{ fontSize: '16px', color: '#2D3748' }}>
                                            Add gift wrapping (+$5.00)
                                        </span>
                                    </label>
                                    <textarea
                                        value={giftMessage}
                                        onChange={(e) => setGiftMessage(e.target.value)}
                                        placeholder="Add a gift message (optional)"
                                        style={{
                                            width: '100%',
                                            padding: '14px',
                                            border: '2px solid #E2E8F0',
                                            borderRadius: '15px',
                                            fontSize: '14px',
                                            fontFamily: 'Fredoka, sans-serif',
                                            outline: 'none',
                                            resize: 'vertical',
                                            minHeight: '80px'
                                        }}
                                    />
                                </div>

                                <div style={{ display: 'flex', gap: '16px' }}>
                                    <button
                                        onClick={handlePreviousStep}
                                        style={{
                                            flex: 1,
                                            background: 'white',
                                            color: '#E53E3E',
                                            border: '3px solid #E53E3E',
                                            padding: '18px 32px',
                                            borderRadius: '50px',
                                            fontSize: '18px',
                                            fontWeight: 'bold',
                                            cursor: 'pointer',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            gap: '12px'
                                        }}
                                    >
                                        <ArrowLeft size={22} />
                                        Back
                                    </button>
                                    <button
                                        onClick={handleNextStep}
                                        style={{
                                            flex: 2,
                                            background: 'linear-gradient(135deg, #E53E3E, #FF6B47)',
                                            color: 'white',
                                            border: 'none',
                                            padding: '18px 32px',
                                            borderRadius: '50px',
                                            fontSize: '18px',
                                            fontWeight: 'bold',
                                            cursor: 'pointer',
                                            boxShadow: '0 6px 0px #C53030',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            gap: '12px'
                                        }}
                                    >
                                        Continue to Payment
                                        <ArrowRight size={22} />
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Step 3: Payment */}
                        {currentStep === 3 && (
                            <div style={{
                                background: 'white',
                                borderRadius: '25px',
                                padding: '40px',
                                border: '4px solid #FFF9F0',
                                boxShadow: '0 8px 0px rgba(0,0,0,0.08)'
                            }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px' }}>
                                    <div style={{
                                        width: '48px',
                                        height: '48px',
                                        borderRadius: '50%',
                                        background: 'linear-gradient(135deg, #E53E3E, #FF6B47)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center'
                                    }}>
                                        <CreditCard size={24} color="white" />
                                    </div>
                                    <h2 style={{ fontSize: '28px', fontWeight: 'bold', color: '#2D3748' }}>
                                        Payment Method
                                    </h2>
                                </div>

                                {/* Payment Method Selection */}
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '32px' }}>
                                    {[
                                        { id: 'card', name: 'Credit/Debit Card', icon: '💳' },
                                        { id: 'paypal', name: 'PayPal', icon: '🅿️' },
                                        { id: 'cod', name: 'Cash on Delivery', icon: '💵' }
                                    ].map((method) => (
                                        <div
                                            key={method.id}
                                            onClick={() => setPaymentMethod(method.id)}
                                            style={{
                                                padding: '20px',
                                                border: paymentMethod === method.id ? '3px solid #E53E3E' : '3px solid #E2E8F0',
                                                borderRadius: '15px',
                                                cursor: 'pointer',
                                                background: paymentMethod === method.id ? '#FFE5E5' : 'white',
                                                transition: 'all 0.3s ease',
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '16px'
                                            }}
                                        >
                                            <div style={{ fontSize: '28px' }}>{method.icon}</div>
                                            <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#2D3748' }}>
                                                {method.name}
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Card Payment Form */}
                                {paymentMethod === 'card' && (
                                    <div style={{ marginBottom: '32px' }}>
                                        <div style={{ marginBottom: '20px' }}>
                                            <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#2D3748', marginBottom: '8px' }}>
                                                Card Number *
                                            </label>
                                            <input
                                                type="text"
                                                value={cardInfo.cardNumber}
                                                onChange={handleCardNumberChange}
                                                placeholder="1234 5678 9012 3456"
                                                maxLength="19"
                                                style={{
                                                    width: '100%',
                                                    padding: '14px',
                                                    border: '2px solid #E2E8F0',
                                                    borderRadius: '15px',
                                                    fontSize: '16px',
                                                    fontFamily: 'Fredoka, sans-serif',
                                                    outline: 'none'
                                                }}
                                            />
                                        </div>

                                        <div style={{ marginBottom: '20px' }}>
                                            <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#2D3748', marginBottom: '8px' }}>
                                                Cardholder Name *
                                            </label>
                                            <input
                                                type="text"
                                                value={cardInfo.cardName}
                                                onChange={(e) => setCardInfo({ ...cardInfo, cardName: e.target.value })}
                                                placeholder="John Doe"
                                                style={{
                                                    width: '100%',
                                                    padding: '14px',
                                                    border: '2px solid #E2E8F0',
                                                    borderRadius: '15px',
                                                    fontSize: '16px',
                                                    fontFamily: 'Fredoka, sans-serif',
                                                    outline: 'none'
                                                }}
                                            />
                                        </div>

                                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                                            <div>
                                                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#2D3748', marginBottom: '8px' }}>
                                                    Expiry Date *
                                                </label>
                                                <input
                                                    type="text"
                                                    value={cardInfo.expiryDate}
                                                    onChange={handleExpiryChange}
                                                    placeholder="MM/YY"
                                                    maxLength="5"
                                                    style={{
                                                        width: '100%',
                                                        padding: '14px',
                                                        border: '2px solid #E2E8F0',
                                                        borderRadius: '15px',
                                                        fontSize: '16px',
                                                        fontFamily: 'Fredoka, sans-serif',
                                                        outline: 'none'
                                                    }}
                                                />
                                            </div>

                                            <div>
                                                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#2D3748', marginBottom: '8px' }}>
                                                    CVV *
                                                </label>
                                                <input
                                                    type="text"
                                                    value={cardInfo.cvv}
                                                    onChange={handleCVVChange}
                                                    placeholder="123"
                                                    maxLength="3"
                                                    style={{
                                                        width: '100%',
                                                        padding: '14px',
                                                        border: '2px solid #E2E8F0',
                                                        borderRadius: '15px',
                                                        fontSize: '16px',
                                                        fontFamily: 'Fredoka, sans-serif',
                                                        outline: 'none'
                                                    }}
                                                />
                                            </div>
                                        </div>

                                        {/* Security Badge */}
                                        <div style={{
                                            marginTop: '20px',
                                            padding: '16px',
                                            background: '#E6F7EE',
                                            borderRadius: '15px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '12px'
                                        }}>
                                            <Lock size={20} color="#48BB78" />
                                            <span style={{ fontSize: '14px', color: '#2D3748' }}>
                                                Your payment information is secure and encrypted
                                            </span>
                                        </div>
                                    </div>
                                )}

                                {/* PayPal Message */}
                                {paymentMethod === 'paypal' && (
                                    <div style={{
                                        padding: '24px',
                                        background: '#FFF9F0',
                                        borderRadius: '15px',
                                        marginBottom: '32px',
                                        textAlign: 'center'
                                    }}>
                                        <div style={{ fontSize: '48px', marginBottom: '16px' }}>🅿️</div>
                                        <p style={{ fontSize: '16px', color: '#4A5568' }}>
                                            You will be redirected to PayPal to complete your payment securely.
                                        </p>
                                    </div>
                                )}

                                {/* COD Message */}
                                {paymentMethod === 'cod' && (
                                    <div style={{
                                        padding: '24px',
                                        background: '#FFF9F0',
                                        borderRadius: '15px',
                                        marginBottom: '32px',
                                        textAlign: 'center'
                                    }}>
                                        <div style={{ fontSize: '48px', marginBottom: '16px' }}>💵</div>
                                        <p style={{ fontSize: '16px', color: '#4A5568' }}>
                                            Pay with cash when your order is delivered to your doorstep.
                                        </p>
                                    </div>
                                )}

                                {/* Terms & Conditions */}
                                <label style={{ display: 'flex', alignItems: 'start', gap: '12px', marginBottom: '32px', cursor: 'pointer' }}>
                                    <input
                                        type="checkbox"
                                        checked={agreeTerms}
                                        onChange={(e) => setAgreeTerms(e.target.checked)}
                                        style={{ width: '20px', height: '20px', marginTop: '2px', cursor: 'pointer' }}
                                    />
                                    <span style={{ fontSize: '14px', color: '#4A5568', lineHeight: '1.6' }}>
                                        I agree to the <span style={{ color: '#E53E3E', fontWeight: '600' }}>Terms & Conditions</span> and <span style={{ color: '#E53E3E', fontWeight: '600' }}>Privacy Policy</span>
                                    </span>
                                </label>

                                <div style={{ display: 'flex', gap: '16px' }}>
                                    <button
                                        onClick={handlePreviousStep}
                                        style={{
                                            flex: 1,
                                            background: 'white',
                                            color: '#E53E3E',
                                            border: '3px solid #E53E3E',
                                            padding: '18px 32px',
                                            borderRadius: '50px',
                                            fontSize: '18px',
                                            fontWeight: 'bold',
                                            cursor: 'pointer',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            gap: '12px'
                                        }}
                                    >
                                        <ArrowLeft size={22} />
                                        Back
                                    </button>
                                    <button
                                        onClick={handlePlaceOrder}
                                        disabled={loading}
                                        style={{
                                            flex: 2,
                                            background: loading ? '#E2E8F0' : 'linear-gradient(135deg, #E53E3E, #FF6B47)',
                                            color: 'white',
                                            border: 'none',
                                            padding: '18px 32px',
                                            borderRadius: '50px',
                                            fontSize: '18px',
                                            fontWeight: 'bold',
                                            cursor: loading ? 'not-allowed' : 'pointer',
                                            boxShadow: loading ? 'none' : '0 6px 0px #C53030',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            gap: '12px'
                                        }}
                                    >
                                        {loading ? (
                                            <>
                                                <div style={{
                                                    width: '20px',
                                                    height: '20px',
                                                    border: '3px solid white',
                                                    borderTop: '3px solid transparent',
                                                    borderRadius: '50%',
                                                    animation: 'spin 1s linear infinite'
                                                }} />
                                                Processing...
                                            </>
                                        ) : (
                                            <>
                                                <Lock size={22} />
                                                Place Order
                                            </>
                                        )}
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Right: Order Summary (Sticky) */}
                    <div style={{ position: 'sticky', top: '100px', height: 'fit-content' }}>
                        <div style={{
                            background: 'white',
                            borderRadius: '25px',
                            padding: '32px',
                            border: '4px solid #FFF9F0',
                            boxShadow: '0 8px 0px rgba(0,0,0,0.08)'
                        }}>
                            <h3 style={{ fontSize: '24px', fontWeight: 'bold', color: '#2D3748', marginBottom: '24px' }}>
                                Order Summary
                            </h3>

                            {/* Cart Items */}
                            <div style={{ marginBottom: '24px', maxHeight: '300px', overflowY: 'auto' }}>
                                {cartItems.map((item) => (
                                    <div key={item.cart_id} style={{ display: 'flex', gap: '12px', marginBottom: '16px' }}>
                                        <img
                                            src={item.toy?.image_url || item.image_url || 'https://via.placeholder.com/60'}
                                            alt={item.toy?.name || item.name || 'Product'}
                                            style={{
                                                width: '60px',
                                                height: '60px',
                                                objectFit: 'cover',
                                                borderRadius: '10px',
                                                border: '2px solid #FFF9F0'
                                            }}
                                        />
                                        <div style={{ flex: 1 }}>
                                            <div style={{ fontSize: '14px', fontWeight: '600', color: '#2D3748', marginBottom: '4px' }}>
                                                {item.toy?.name || item.name || 'Product'}
                                            </div>
                                            <div style={{ fontSize: '12px', color: '#718096' }}>
                                                Qty: {item.quantity}
                                            </div>
                                        </div>
                                        <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#E53E3E' }}>
                                            ${((item.toy?.price || item.price || 0) * item.quantity).toFixed(2)}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div style={{ height: '2px', background: '#FFE5E5', marginBottom: '24px' }} />

                            {/* Promo Code */}
                            {!appliedPromo ? (
                                <div style={{ marginBottom: '24px' }}>
                                    <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#2D3748', marginBottom: '8px' }}>
                                        Promo Code
                                    </label>
                                    <div style={{ display: 'flex', gap: '8px' }}>
                                        <input
                                            type="text"
                                            value={promoCode}
                                            onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                                            placeholder="Enter code"
                                            style={{
                                                flex: 1,
                                                padding: '12px',
                                                border: '2px solid #E2E8F0',
                                                borderRadius: '15px',
                                                fontSize: '14px',
                                                fontFamily: 'Fredoka, sans-serif',
                                                outline: 'none'
                                            }}
                                        />
                                        <button
                                            onClick={applyPromoCode}
                                            disabled={!promoCode}
                                            style={{
                                                background: promoCode ? 'linear-gradient(135deg, #E53E3E, #FF6B47)' : '#E2E8F0',
                                                color: 'white',
                                                border: 'none',
                                                padding: '12px 20px',
                                                borderRadius: '15px',
                                                fontSize: '14px',
                                                fontWeight: 'bold',
                                                cursor: promoCode ? 'pointer' : 'not-allowed'
                                            }}
                                        >
                                            Apply
                                        </button>
                                    </div>
                                    {promoError && (
                                        <div style={{ fontSize: '12px', color: '#E53E3E', marginTop: '8px' }}>
                                            {promoError}
                                        </div>
                                    )}
                                    <div style={{ fontSize: '12px', color: '#718096', marginTop: '8px' }}>
                                        Try: SAVE10, SAVE20, or FLAT5
                                    </div>
                                </div>
                            ) : (
                                <div style={{
                                    marginBottom: '24px',
                                    padding: '16px',
                                    background: '#E6F7EE',
                                    border: '2px solid #48BB78',
                                    borderRadius: '15px',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center'
                                }}>
                                    <div>
                                        <div style={{ fontSize: '14px', fontWeight: 'bold', color: '#2D3748' }}>
                                            {appliedPromo.code}
                                        </div>
                                        <div style={{ fontSize: '12px', color: '#48BB78' }}>
                                            Discount applied
                                        </div>
                                    </div>
                                    <button
                                        onClick={removePromo}
                                        style={{
                                            background: 'none',
                                            border: 'none',
                                            color: '#718096',
                                            cursor: 'pointer',
                                            fontSize: '14px',
                                            fontWeight: '600'
                                        }}
                                    >
                                        Remove
                                    </button>
                                </div>
                            )}

                            {/* Price Breakdown */}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
                                    <span style={{ color: '#4A5568' }}>Subtotal</span>
                                    <span style={{ fontWeight: '600', color: '#2D3748' }}>${subtotal.toFixed(2)}</span>
                                </div>

                                {appliedPromo && (
                                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
                                        <span style={{ color: '#48BB78' }}>Discount</span>
                                        <span style={{ fontWeight: '600', color: '#48BB78' }}>-${promoDiscount.toFixed(2)}</span>
                                    </div>
                                )}

                                {tierDiscountValue > 0 && (
                                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
                                        <span style={{ color: '#805AD5' }}>Loyalty Discount ({tierPercentage}% {tierName})</span>
                                        <span style={{ fontWeight: '600', color: '#805AD5' }}>-${tierDiscountValue.toFixed(2)}</span>
                                    </div>
                                )}

                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
                                    <span style={{ color: '#4A5568' }}>Delivery</span>
                                    <span style={{ fontWeight: '600', color: deliveryCharge === 0 ? '#48BB78' : '#2D3748' }}>
                                        {deliveryCharge === 0 ? 'FREE' : `$${deliveryCharge.toFixed(2)}`}
                                    </span>
                                </div>

                                {giftWrap && (
                                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
                                        <span style={{ color: '#4A5568' }}>Gift Wrapping</span>
                                        <span style={{ fontWeight: '600', color: '#2D3748' }}>${giftWrapCharge.toFixed(2)}</span>
                                    </div>
                                )}

                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
                                    <span style={{ color: '#4A5568' }}>Tax (8%)</span>
                                    <span style={{ fontWeight: '600', color: '#2D3748' }}>${tax.toFixed(2)}</span>
                                </div>
                            </div>

                            <div style={{ height: '2px', background: '#FFE5E5', marginBottom: '24px' }} />

                            {/* Total */}
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
                                <span style={{ fontSize: '20px', fontWeight: 'bold', color: '#2D3748' }}>Total</span>
                                <span style={{ fontSize: '28px', fontWeight: 'bold', color: '#E53E3E' }}>${total.toFixed(2)}</span>
                            </div>

                            {/* Trust Badges */}
                            <div style={{ paddingTop: '24px', borderTop: '2px solid #FFE5E5' }}>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                        <Lock size={18} color="#48BB78" />
                                        <span style={{ fontSize: '13px', color: '#4A5568' }}>Secure Payment</span>
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                        <Truck size={18} color="#3182CE" />
                                        <span style={{ fontSize: '13px', color: '#4A5568' }}>Free shipping over $50</span>
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                        <Package size={18} color="#DD6B20" />
                                        <span style={{ fontSize: '13px', color: '#4A5568' }}>Easy returns</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <style>{`
                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
            `}</style>
        </div>
    );
};

export default Checkout;
