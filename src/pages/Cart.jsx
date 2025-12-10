import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingCart, Trash2, CreditCard, MapPin, User, Phone, Check, ArrowLeft, AlertCircle } from 'lucide-react';
import './Cart.css';

// Mock cart items (in real app, fetch from context/Redux/localStorage)
const mockCartItems = [
  { id: 1, name: 'Magic Unicorn Plush', image: 'https://toyland.com.pk/cdn/shop/files/Untitleddesign_1170x.webp?v=1754702483', price: 19.99, quantity: 2, subtotal: 39.98 },
  { id: 2, name: 'Dancing Cactus Toy', image: 'https://toyland.com.pk/cdn/shop/products/4f72ef407a93fc57fceafc9f29d1ea42_540x_86c55a48-02c1-4e37-b9c6-44d17910c4d4_290x.gif?v=1754942212', price: 24.99, quantity: 1, subtotal: 24.99 },
];

// Mock shipping options
const shippingOptions = [
  { id: 'standard', label: 'Standard Shipping (3-5 days)', cost: 5.99 },
  { id: 'express', label: 'Express Shipping (1-2 days)', cost: 12.99 },
];

const Cart = () => {
  const [cartItems, setCartItems] = useState(mockCartItems);
  const [shippingOption, setShippingOption] = useState('standard');
  const [billingSameAsShipping, setBillingSameAsShipping] = useState(true);
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    address: '', city: '', state: '', zip: '',
    cardNumber: '', expiry: '', cvv: '',
    billingFirstName: '', billingLastName: '', billingAddress: '', billingCity: '', billingState: '', billingZip: '',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Simple auth check (in real app, use context/Redux)
    const token = localStorage.getItem('token') || localStorage.getItem('rememberMe');
    if (!token) {
      navigate('/login');
      return;
    }
  }, [navigate]);

  const updateQuantity = (id, delta) => {
    setCartItems(prev => prev.map(item => 
      item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta), subtotal: (item.price * Math.max(1, item.quantity + delta)).toFixed(2) } : item
    ));
  };

  const removeItem = (id) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const total = cartItems.reduce((sum, item) => sum + parseFloat(item.subtotal), 0);
  const shippingCost = shippingOptions.find(opt => opt.id === shippingOption)?.cost || 0;
  const grandTotal = total + shippingCost;

  const validateForm = () => {
    const newErrors = {};
    if (!formData.firstName) newErrors.firstName = 'First name is required';
    if (!formData.lastName) newErrors.lastName = 'Last name is required';
    if (!formData.email || !/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Valid email is required';
    if (!formData.address) newErrors.address = 'Address is required';
    if (!formData.city) newErrors.city = 'City is required';
    if (!formData.state) newErrors.state = 'State is required';
    if (!formData.zip || !/^\d{5}$/.test(formData.zip)) newErrors.zip = 'Valid ZIP code (5 digits) is required';
    if (!formData.cardNumber || !/^\d{16}$/.test(formData.cardNumber.replace(/\s/g, ''))) newErrors.cardNumber = 'Valid 16-digit card number is required';
    if (!formData.expiry || !/^(0[1-9]|1[0-2])\/\d{2}$/.test(formData.expiry)) newErrors.expiry = 'Valid MM/YY expiry is required';
    if (!formData.cvv || !/^\d{3,4}$/.test(formData.cvv)) newErrors.cvv = 'Valid CVV (3-4 digits) is required';
    if (!billingSameAsShipping) {
      if (!formData.billingFirstName) newErrors.billingFirstName = 'Billing first name is required';
      if (!formData.billingAddress) newErrors.billingAddress = 'Billing address is required';
      // Add more billing validations as needed
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsLoading(true);
    // Simulate payment processing
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
    }, 2000);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  if (isSubmitted) {
    return (
      <div className="cart-page confirmation-page">
        <div className="container">
          <motion.div 
            className="confirmation-content"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <Check size={64} className="success-icon" />
            <h1>Order Confirmed!</h1>
            <p>Thank you for your purchase. Your order has been placed successfully. You'll receive a confirmation email shortly.</p>
            <div className="order-summary">
              <h3>Order Summary</h3>
              <p>Order ID: #{Math.random().toString(36).substr(2, 9).toUpperCase()}</p>
              <p>Total: ${grandTotal.toFixed(2)}</p>
            </div>
            <button onClick={() => navigate('/dashboard')} className="continue-shopping-btn">
              Continue Shopping
            </button>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container">
        <motion.div 
          className="cart-header"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <button onClick={() => navigate('/dashboard')} className="back-btn">
            <ArrowLeft size={20} /> Back to Dashboard
          </button>
          <h1><ShoppingCart size={32} /> Checkout</h1>
        </motion.div>

        <form onSubmit={handleSubmit} className="checkout-form">
          {/* Cart Items */}
          <section className="cart-items-section">
            <h2>Your Cart</h2>
            {cartItems.length === 0 ? (
              <div className="empty-cart">
                <ShoppingCart size={48} />
                <p>Your cart is empty. <Link to="/products">Continue Shopping</Link></p>
              </div>
            ) : (
              <div className="cart-items">
                {cartItems.map((item) => (
                  <motion.div 
                    key={item.id} 
                    className="cart-item"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <img src={item.image} alt={item.name} className="item-image" />
                    <div className="item-details">
                      <h3>{item.name}</h3>
                      <p>${item.price}</p>
                    </div>
                    <div className="quantity-controls">
                      <button type="button" onClick={() => updateQuantity(item.id, -1)}>-</button>
                      <span>{item.quantity}</span>
                      <button type="button" onClick={() => updateQuantity(item.id, 1)}>+</button>
                    </div>
                    <div className="item-total">${item.subtotal}</div>
                    <button type="button" onClick={() => removeItem(item.id)} className="remove-btn">
                      <Trash2 size={16} />
                    </button>
                  </motion.div>
                ))}
              </div>
            )}
          </section>

          {/* Shipping Form */}
          <section className="shipping-section">
            <h2><MapPin size={24} /> Shipping Address</h2>
            <div className="form-row">
              <div className="form-group half">
                <label>First Name</label>
                <input 
                  type="text" 
                  name="firstName" 
                  value={formData.firstName} 
                  onChange={handleInputChange} 
                  className={errors.firstName ? 'error' : ''} 
                />
                {errors.firstName && <span className="error-text"><AlertCircle size={16} /> {errors.firstName}</span>}
              </div>
              <div className="form-group half">
                <label>Last Name</label>
                <input 
                  type="text" 
                  name="lastName" 
                  value={formData.lastName} 
                  onChange={handleInputChange} 
                  className={errors.lastName ? 'error' : ''} 
                />
                {errors.lastName && <span className="error-text"><AlertCircle size={16} /> {errors.lastName}</span>}
              </div>
            </div>
            <div className="form-row">
              <div className="form-group half">
                <label>Email</label>
                <input 
                  type="email" 
                  name="email" 
                  value={formData.email} 
                  onChange={handleInputChange} 
                  className={errors.email ? 'error' : ''} 
                />
                {errors.email && <span className="error-text"><AlertCircle size={16} /> {errors.email}</span>}
              </div>
              <div className="form-group half">
                <label>Phone</label>
                <input 
                  type="tel" 
                  name="phone" 
                  value={formData.phone} 
                  onChange={handleInputChange} 
                />
              </div>
            </div>
            <div className="form-group full">
              <label>Address</label>
              <input 
                type="text" 
                name="address" 
                value={formData.address} 
                onChange={handleInputChange} 
                placeholder="Street address" 
                className={errors.address ? 'error' : ''} 
              />
              {errors.address && <span className="error-text"><AlertCircle size={16} /> {errors.address}</span>}
            </div>
            <div className="form-row">
              <div className="form-group third">
                <label>City</label>
                <input 
                  type="text" 
                  name="city" 
                  value={formData.city} 
                  onChange={handleInputChange} 
                  className={errors.city ? 'error' : ''} 
                />
                {errors.city && <span className="error-text"><AlertCircle size={16} /> {errors.city}</span>}
              </div>
              <div className="form-group third">
                <label>State</label>
                <input 
                  type="text" 
                  name="state" 
                  value={formData.state} 
                  onChange={handleInputChange} 
                  className={errors.state ? 'error' : ''} 
                />
                {errors.state && <span className="error-text"><AlertCircle size={16} /> {errors.state}</span>}
              </div>
              <div className="form-group third">
                <label>ZIP Code</label>
                <input 
                  type="text" 
                  name="zip" 
                  value={formData.zip} 
                  onChange={handleInputChange} 
                  maxLength={5}
                  className={errors.zip ? 'error' : ''} 
                />
                {errors.zip && <span className="error-text"><AlertCircle size={16} /> {errors.zip}</span>}
              </div>
            </div>
            <div className="shipping-options">
              <label>Shipping Method</label>
              {shippingOptions.map(opt => (
                <label key={opt.id} className="radio-option">
                  <input type="radio" name="shipping" value={opt.id} checked={shippingOption === opt.id} onChange={(e) => setShippingOption(e.target.value)} />
                  <span>{opt.label} - ${opt.cost}</span>
                </label>
              ))}
            </div>
          </section>

          {/* Billing Form */}
          <section className="billing-section">
            <div className="checkbox-group">
              <label>
                <input type="checkbox" checked={billingSameAsShipping} onChange={(e) => setBillingSameAsShipping(e.target.checked)} />
                Billing address same as shipping
              </label>
            </div>
            {!billingSameAsShipping && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                transition={{ duration: 0.3 }}
                className="billing-form"
              >
                {/* Similar fields for billing as shipping */}
                <div className="form-row">
                  <div className="form-group half">
                    <label>Billing First Name</label>
                    <input 
                      type="text" 
                      name="billingFirstName" 
                      value={formData.billingFirstName} 
                      onChange={handleInputChange} 
                      className={errors.billingFirstName ? 'error' : ''} 
                    />
                    {errors.billingFirstName && <span className="error-text"><AlertCircle size={16} /> {errors.billingFirstName}</span>}
                  </div>
                  <div className="form-group half">
                    <label>Billing Last Name</label>
                    <input 
                      type="text" 
                      name="billingLastName" 
                      value={formData.billingLastName} 
                      onChange={handleInputChange} 
                    />
                  </div>
                </div>
                <div className="form-group full">
                  <label>Billing Address</label>
                  <input 
                    type="text" 
                    name="billingAddress" 
                    value={formData.billingAddress} 
                    onChange={handleInputChange} 
                    className={errors.billingAddress ? 'error' : ''} 
                  />
                  {errors.billingAddress && <span className="error-text"><AlertCircle size={16} /> {errors.billingAddress}</span>}
                </div>
                {/* Add more billing fields as needed */}
              </motion.div>
            )}
          </section>

          {/* Payment */}
          <section className="payment-section">
            <h2><CreditCard size={24} /> Payment</h2>
            <div className="form-group full">
              <label>Card Number</label>
              <input 
                type="text" 
                name="cardNumber" 
                value={formData.cardNumber.replace(/\s/g, '').replace(/(.{4})/g, '$1 ').trim()} 
                onChange={(e) => setFormData(prev => ({ ...prev, cardNumber: e.target.value.replace(/\s/g, '') }))} 
                placeholder="1234 5678 9012 3456"
                maxLength={19}
                className={errors.cardNumber ? 'error' : ''} 
              />
              {errors.cardNumber && <span className="error-text"><AlertCircle size={16} /> {errors.cardNumber}</span>}
            </div>
            <div className="form-row">
              <div className="form-group half">
                <label>Expiry Date</label>
                <input 
                  type="text" 
                  name="expiry" 
                  value={formData.expiry} 
                  onChange={handleInputChange} 
                  placeholder="MM/YY"
                  maxLength={5}
                  className={errors.expiry ? 'error' : ''} 
                />
                {errors.expiry && <span className="error-text"><AlertCircle size={16} /> {errors.expiry}</span>}
              </div>
              <div className="form-group half">
                <label>CVV</label>
                <input 
                  type="text" 
                  name="cvv" 
                  value={formData.cvv} 
                  onChange={handleInputChange} 
                  placeholder="123"
                  maxLength={4}
                  className={errors.cvv ? 'error' : ''} 
                />
                {errors.cvv && <span className="error-text"><AlertCircle size={16} /> {errors.cvv}</span>}
              </div>
            </div>
          </section>

          {/* Order Summary */}
          <aside className="order-summary">
            <h2>Order Summary</h2>
            <div className="summary-item">
              <span>Subtotal</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div className="summary-item">
              <span>Shipping</span>
              <span>${shippingCost.toFixed(2)}</span>
            </div>
            <div className="summary-total">
              <span>Total</span>
              <span>${grandTotal.toFixed(2)}</span>
            </div>
            <button type="submit" disabled={isLoading || cartItems.length === 0} className="payment-btn">
              {isLoading ? 'Processing...' : `Pay $${grandTotal.toFixed(2)}`}
            </button>
          </aside>
        </form>
      </div>
    </div>
  );
};

export default Cart;