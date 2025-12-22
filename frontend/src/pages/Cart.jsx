import { ArrowRight, Heart, Minus, Plus, RotateCcw, Shield, ShoppingCart, Tag, Trash2, Truck, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import api from '../services/api';

const Cart = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { cartItems, updateQuantity, removeFromCart, fetchCart, getCartTotals, loading: cartLoading } = useCart();
  const [loading, setLoading] = useState(true);
  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoError, setPromoError] = useState('');

  useEffect(() => {
    // Fetch cart when page loads (if authenticated)
    const loadCart = async () => {
      if (isAuthenticated && fetchCart) {
        console.log('Cart page: Fetching cart...');
        await fetchCart();
      }
      setLoading(false);
    };
    loadCart();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated]); // Only re-fetch when auth status changes

  const handleUpdateQuantity = async (cartId, newQuantity, stock) => {
    if (newQuantity < 1 || newQuantity > stock) return;
    await updateQuantity(cartId, newQuantity);
  };

  const handleRemoveItem = async (cartId) => {
    await removeFromCart(cartId);
  };

  const moveToWishlist = async (cartId) => {
    console.log('Move to wishlist:', cartId);
    // Implement wishlist logic
    handleRemoveItem(cartId);
  };

  const applyPromoCode = async () => {
    setPromoError('');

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
    }
  };

  const removePromo = () => {
    setAppliedPromo(null);
  };

  // Calculate totals
  const { subtotal: calcSubtotal, tierDiscount: tierDiscountAmount, tierPercentage, tierName } = getCartTotals();
  const subtotal = calcSubtotal;
  const promoDiscount = appliedPromo
    ? appliedPromo.type === 'percentage'
      ? (subtotal * appliedPromo.discount) / 100
      : appliedPromo.discount
    : 0;
  const tierDiscountValue = tierDiscountAmount || 0;
  const shipping = subtotal >= 50 ? 0 : 5.99;
  const tax = (subtotal - promoDiscount - tierDiscountValue) * 0.08; // 8% tax
  const total = subtotal - promoDiscount - tierDiscountValue + shipping + tax;

  // Free shipping progress
  const freeShippingThreshold = 50;
  const amountForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);
  const shippingProgress = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  if (loading) {
    return (
      <div style={{ fontFamily: 'Fredoka, sans-serif', minHeight: '100vh', background: '#FFF9F0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{
            width: '60px',
            height: '60px',
            border: '6px solid #FFE5E5',
            borderTop: '6px solid #E53E3E',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 20px'
          }} />
          <p style={{ fontSize: '18px', color: '#4A5568' }}>Loading your cart...</p>
          <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div style={{ fontFamily: 'Fredoka, sans-serif', minHeight: '100vh', background: '#FFF9F0' }}>
        {/* Empty Cart State */}
        <div style={{ maxWidth: '600px', margin: '0 auto', padding: '80px 20px', textAlign: 'center' }}>
          <div style={{
            width: '150px',
            height: '150px',
            margin: '0 auto 32px',
            background: 'linear-gradient(135deg, #FFE5E5, #FFD1D1)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <ShoppingCart size={80} color="#E53E3E" />
          </div>
          <h2 style={{ fontSize: '36px', fontWeight: 'bold', color: '#2D3748', marginBottom: '16px' }}>
            Your Cart is Empty
          </h2>
          <p style={{ fontSize: '18px', color: '#4A5568', marginBottom: '32px' }}>
            Looks like you haven't added any toys yet. Start shopping and fill your cart with amazing toys!
          </p>
          <button
            onClick={() => navigate('/products')}
            style={{
              background: 'linear-gradient(135deg, #E53E3E, #FF6B47)',
              color: 'white',
              border: 'none',
              padding: '18px 48px',
              borderRadius: '50px',
              fontSize: '18px',
              fontWeight: 'bold',
              cursor: 'pointer',
              boxShadow: '0 6px 0px #C53030',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '12px',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-4px)';
              e.target.style.boxShadow = '0 10px 0px #C53030';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 6px 0px #C53030';
            }}
          >
            <ShoppingCart size={22} />
            Browse Products
          </button>

          {/* Recommended Products */}
          <div style={{ marginTop: '60px', textAlign: 'left' }}>
            <h3 style={{ fontSize: '24px', fontWeight: 'bold', color: '#2D3748', marginBottom: '24px', textAlign: 'center' }}>
              Recommended for You
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  onClick={() => navigate(`/products/${item}`)}
                  style={{
                    background: 'white',
                    borderRadius: '20px',
                    overflow: 'hidden',
                    cursor: 'pointer',
                    border: '3px solid #FFF9F0',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                    transition: 'all 0.3s ease'
                  }}
                >
                  <img
                    src={`https://images.unsplash.com/photo-${1551361415 + item * 1000}-69c87624334f?w=200&h=200&fit=crop`}
                    alt="Product"
                    style={{ width: '100%', height: '150px', objectFit: 'cover' }}
                  />
                  <div style={{ padding: '16px' }}>
                    <h4 style={{ fontSize: '14px', fontWeight: 'bold', color: '#2D3748', marginBottom: '8px' }}>
                      Toy Product {item}
                    </h4>
                    <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#E53E3E' }}>
                      ${(29.99 + item * 10).toFixed(2)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ fontFamily: 'Fredoka, sans-serif', minHeight: '100vh', background: '#FFF9F0' }}>
      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, #E53E3E 0%, #FF6B47 100%)', padding: '40px 20px', color: 'white' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h1 style={{ fontSize: '42px', fontWeight: 'bold', marginBottom: '8px' }}>
            Shopping Cart 🛒
          </h1>
          <p style={{ fontSize: '18px', opacity: 0.9 }}>
            {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'} in your cart
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 20px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 400px', gap: '32px' }}>
          {/* Left: Cart Items */}
          <div>
            {/* Continue Shopping Link */}
            <button
              onClick={() => navigate('/products')}
              style={{
                background: 'none',
                border: 'none',
                color: '#E53E3E',
                fontSize: '16px',
                fontWeight: '600',
                cursor: 'pointer',
                marginBottom: '24px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              ← Continue Shopping
            </button>

            {/* Cart Items List */}
            <div style={{
              background: 'white',
              borderRadius: '25px',
              padding: '32px',
              border: '4px solid #FFF9F0',
              boxShadow: '0 8px 0px rgba(0,0,0,0.08)'
            }}>
              {cartItems.map((item, index) => (
                <div key={item.cart_id}>
                  <div style={{ display: 'flex', gap: '20px', padding: '20px 0' }}>
                    {/* Product Image */}
                    <img
                      src={item.toy?.image_url || item.image_url || 'https://via.placeholder.com/120'}
                      alt={item.toy?.name || item.name || 'Product'}
                      onClick={() => navigate(`/products/${item.toy_id}`)}
                      style={{
                        width: '120px',
                        height: '120px',
                        objectFit: 'cover',
                        borderRadius: '15px',
                        cursor: 'pointer',
                        border: '3px solid #FFF9F0'
                      }}
                    />

                    {/* Product Details */}
                    <div style={{ flex: 1 }}>
                      <h3
                        onClick={() => navigate(`/products/${item.toy_id}`)}
                        style={{
                          fontSize: '20px',
                          fontWeight: 'bold',
                          color: '#2D3748',
                          marginBottom: '8px',
                          cursor: 'pointer'
                        }}
                      >
                        {item.toy?.name || item.name || 'Product'}
                      </h3>
                      <p style={{ fontSize: '14px', color: '#718096', marginBottom: '12px' }}>
                        Category: {item.toy?.category_name || item.category || 'Toys'}
                      </p>

                      {/* Stock Warning */}
                      {(item.toy?.stock || item.stock || 0) < 10 && (
                        <div style={{
                          background: '#FFF5E5',
                          color: '#DD6B20',
                          padding: '6px 12px',
                          borderRadius: '50px',
                          fontSize: '12px',
                          fontWeight: '600',
                          display: 'inline-block',
                          marginBottom: '12px'
                        }}>
                          Only {item.toy?.stock || item.stock} left in stock!
                        </div>
                      )}

                      {/* Quantity Selector */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <button
                          onClick={() => handleUpdateQuantity(item.cart_id, item.quantity - 1, item.toy?.stock || item.stock || 999)}
                          disabled={item.quantity <= 1}
                          style={{
                            width: '36px',
                            height: '36px',
                            borderRadius: '50%',
                            border: '2px solid #E2E8F0',
                            background: 'white',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: item.quantity <= 1 ? 'not-allowed' : 'pointer'
                          }}
                        >
                          <Minus size={16} color={item.quantity <= 1 ? '#CBD5E0' : '#E53E3E'} />
                        </button>
                        <span style={{ fontSize: '18px', fontWeight: 'bold', minWidth: '40px', textAlign: 'center' }}>
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => handleUpdateQuantity(item.cart_id, item.quantity + 1, item.toy?.stock || item.stock || 999)}
                          disabled={item.quantity >= (item.toy?.stock || item.stock || 999)}
                          style={{
                            width: '36px',
                            height: '36px',
                            borderRadius: '50%',
                            border: '2px solid #E2E8F0',
                            background: 'white',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: item.quantity >= (item.toy?.stock || item.stock || 999) ? 'not-allowed' : 'pointer'
                          }}
                        >
                          <Plus size={16} color={item.quantity >= (item.toy?.stock || item.stock || 999) ? '#CBD5E0' : '#E53E3E'} />
                        </button>
                      </div>

                      {/* Actions */}
                      <div style={{ display: 'flex', gap: '16px', marginTop: '12px' }}>
                        <button
                          onClick={() => moveToWishlist(item.cart_id)}
                          style={{
                            background: 'none',
                            border: 'none',
                            color: '#805AD5',
                            fontSize: '14px',
                            fontWeight: '600',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px'
                          }}
                        >
                          <Heart size={16} />
                          Move to Wishlist
                        </button>
                        <button
                          onClick={() => handleRemoveItem(item.cart_id)}
                          style={{
                            background: 'none',
                            border: 'none',
                            color: '#E53E3E',
                            fontSize: '14px',
                            fontWeight: '600',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px'
                          }}
                        >
                          <Trash2 size={16} />
                          Remove
                        </button>
                      </div>
                    </div>

                    {/* Price */}
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#E53E3E', marginBottom: '8px' }}>
                        ${item.subtotal?.toFixed(2) || ((item.toy?.price || item.price || 0) * item.quantity).toFixed(2)}
                      </div>
                      <div style={{ fontSize: '14px', color: '#718096' }}>
                        ${(item.toy?.price || item.price || 0).toFixed(2)} each
                      </div>
                    </div>
                  </div>

                  {/* Divider */}
                  {index < cartItems.length - 1 && (
                    <div style={{ height: '2px', background: '#FFE5E5', margin: '20px 0' }} />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right: Order Summary (Sticky) */}
          <div style={{ position: 'sticky', top: '100px', height: 'fit-content' }}>
            {/* Free Shipping Progress */}
            {subtotal < freeShippingThreshold && (
              <div style={{
                background: 'white',
                borderRadius: '20px',
                padding: '20px',
                marginBottom: '20px',
                border: '3px solid #E6F7EE',
                boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                  <Truck size={24} color="#48BB78" />
                  <div>
                    <div style={{ fontSize: '14px', fontWeight: 'bold', color: '#2D3748' }}>
                      ${amountForFreeShipping.toFixed(2)} away from FREE shipping!
                    </div>
                  </div>
                </div>
                <div style={{ height: '8px', background: '#E2E8F0', borderRadius: '10px', overflow: 'hidden' }}>
                  <div style={{
                    height: '100%',
                    width: `${shippingProgress}%`,
                    background: 'linear-gradient(135deg, #48BB78, #68D391)',
                    transition: 'width 0.3s ease'
                  }} />
                </div>
              </div>
            )}

            {/* Promo Code */}
            <div style={{
              background: 'white',
              borderRadius: '20px',
              padding: '24px',
              marginBottom: '20px',
              border: '3px solid #FFF9F0',
              boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                <Tag size={20} color="#E53E3E" />
                <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#2D3748' }}>
                  Promo Code
                </h3>
              </div>

              {appliedPromo ? (
                <div style={{
                  background: '#E6F7EE',
                  border: '2px solid #48BB78',
                  borderRadius: '15px',
                  padding: '16px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <div>
                    <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#2D3748' }}>
                      {appliedPromo.code}
                    </div>
                    <div style={{ fontSize: '14px', color: '#48BB78' }}>
                      -{appliedPromo.type === 'percentage' ? `${appliedPromo.discount}%` : `$${appliedPromo.discount}`} discount applied
                    </div>
                  </div>
                  <button
                    onClick={removePromo}
                    style={{
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      padding: '4px'
                    }}
                  >
                    <X size={20} color="#718096" />
                  </button>
                </div>
              ) : (
                <>
                  <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
                    <input
                      type="text"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                      placeholder="Enter code"
                      style={{
                        flex: 1,
                        padding: '12px 16px',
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
                        padding: '12px 24px',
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
                </>
              )}
            </div>

            {/* Order Summary */}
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

              {/* Summary Rows */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '24px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '16px' }}>
                  <span style={{ color: '#4A5568' }}>Subtotal ({cartItems.length} items)</span>
                  <span style={{ fontWeight: '600', color: '#2D3748' }}>${subtotal.toFixed(2)}</span>
                </div>

                {appliedPromo && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '16px' }}>
                    <span style={{ color: '#48BB78' }}>Discount ({appliedPromo.code})</span>
                    <span style={{ fontWeight: '600', color: '#48BB78' }}>-${promoDiscount.toFixed(2)}</span>
                  </div>
                )}

                {tierDiscountValue > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '16px' }}>
                    <span style={{ color: '#805AD5' }}>Loyalty Discount ({tierPercentage}% {tierName})</span>
                    <span style={{ fontWeight: '600', color: '#805AD5' }}>-${tierDiscountValue.toFixed(2)}</span>
                  </div>
                )}

                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '16px' }}>
                  <span style={{ color: '#4A5568' }}>Shipping</span>
                  <span style={{ fontWeight: '600', color: shipping === 0 ? '#48BB78' : '#2D3748' }}>
                    {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                  </span>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '16px' }}>
                  <span style={{ color: '#4A5568' }}>Tax (8%)</span>
                  <span style={{ fontWeight: '600', color: '#2D3748' }}>${tax.toFixed(2)}</span>
                </div>
              </div>

              {/* Divider */}
              <div style={{ height: '2px', background: '#FFE5E5', marginBottom: '24px' }} />

              {/* Total */}
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '32px' }}>
                <span style={{ fontSize: '20px', fontWeight: 'bold', color: '#2D3748' }}>Total</span>
                <span style={{ fontSize: '28px', fontWeight: 'bold', color: '#E53E3E' }}>${total.toFixed(2)}</span>
              </div>

              {/* Checkout Button */}
              <button
                onClick={() => navigate('/checkout')}
                style={{
                  width: '100%',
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
                  gap: '12px',
                  marginBottom: '16px',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-4px)';
                  e.target.style.boxShadow = '0 10px 0px #C53030';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 6px 0px #C53030';
                }}
              >
                Proceed to Checkout
                <ArrowRight size={22} />
              </button>

              {/* Continue Shopping */}
              <button
                onClick={() => navigate('/products')}
                style={{
                  width: '100%',
                  background: 'white',
                  color: '#E53E3E',
                  border: '3px solid #E53E3E',
                  padding: '16px 32px',
                  borderRadius: '50px',
                  fontSize: '16px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = '#E53E3E';
                  e.target.style.color = 'white';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'white';
                  e.target.style.color = '#E53E3E';
                }}
              >
                Continue Shopping
              </button>

              {/* Trust Badges */}
              <div style={{ marginTop: '32px', paddingTop: '24px', borderTop: '2px solid #FFE5E5' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <Shield size={20} color="#48BB78" />
                    <span style={{ fontSize: '14px', color: '#4A5568' }}>Secure Payment</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <Truck size={20} color="#3182CE" />
                    <span style={{ fontSize: '14px', color: '#4A5568' }}>Free shipping over $50</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <RotateCcw size={20} color="#DD6B20" />
                    <span style={{ fontSize: '14px', color: '#4A5568' }}>30-day easy returns</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
