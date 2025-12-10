import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, ShoppingCart, Clock, Package, Star, ArrowRight, User, Star as LoyaltyStar, LogOut } from 'lucide-react';
import './CustomerDashboard.css';

// Mock user data (in real app, fetch from API/localStorage)
const mockUser = { name: 'Sarah Johnson', email: 'sarah@example.com' };

// Mock personalized recommendations (based on past views/orders)
const recommendations = [
  { id: 1, name: 'Magic Unicorn Plush', image: 'https://toyland.com.pk/cdn/shop/files/Untitleddesign_1170x.webp?v=1754702483', price: '$19.99', rating: 4.8 },
  { id: 2, name: 'Dancing Cactus Toy', image: 'https://toyland.com.pk/cdn/shop/products/4f72ef407a93fc57fceafc9f29d1ea42_540x_86c55a48-02c1-4e37-b9c6-44d17910c4d4_290x.gif?v=1754942212', price: '$24.99', rating: 4.7 },
  { id: 3, name: 'Hot Wheels Set', image: 'https://toyland.com.pk/cdn/shop/files/4b9cf3cb55d122c5df071298949a4d79.jpg_720x720q80_720x.webp?v=1754704278', price: '$14.99', rating: 4.9 },
];

// Mock cart summary
const cartSummary = { items: 3, total: '$59.97' };

// Mock recent orders
const recentOrders = [
  { id: '#12345', date: 'Dec 5, 2025', items: 2, total: '$39.98', status: 'Delivered', tracking: '/track/12345' },
  { id: '#12346', date: 'Dec 2, 2025', items: 1, total: '$24.99', status: 'Shipped', tracking: '/track/12346' },
  { id: '#12347', date: 'Nov 28, 2025', items: 4, total: '$89.96', status: 'Pending', tracking: '/track/12347' },
];

// Quick categories
const categories = [
  { name: 'Girls Toys', path: '/products?category=girls', icon: '👧' },
  { name: 'Boys Toys', path: '/products?category=boys', icon: '🧑‍🚀' },
  { name: 'Toddlers', path: '/products?category=toddlers', icon: '👶' },
  { name: 'Best Sellers', path: '/products?category=best-sellers', icon: '⭐' },
];

const CustomerDashboard = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Auth check: Redirect to login if not authenticated
    const token = localStorage.getItem('token') || localStorage.getItem('rememberMe');
    if (!token) {
      navigate('/login');
      return;
    }

    // Simulate loading personalized data
    const timer = setTimeout(() => {
      // In real app, fetch from API
    }, 500);
    return () => clearTimeout(timer);
  }, [navigate]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Navigate to search results
      window.location.href = `/search?q=${encodeURIComponent(searchQuery)}`;
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('rememberMe');
    navigate('/login');
  };

  return (
    <div className="dashboard">
      <div className="container">
        {/* Welcome Section with Personalized Recommendations */}
        <motion.section 
          className="welcome-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="welcome-header">
            <div className="user-greeting">
              <User size={32} />
              <div>
                <h1>Welcome back, {mockUser.name}!</h1>
                <p>Here's what's new for you based on your recent views.</p>
              </div>
            </div>
            <div className="profile-dropdown-wrapper">
              <button 
                className="profile-trigger"
                onClick={() => setShowProfileDropdown(!showProfileDropdown)}
              >
                <User size={24} />
                <span>Account</span>
              </button>
              {showProfileDropdown && (
                <motion.div 
                  className="profile-dropdown"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.15 }}
                >
                  <Link to="/profile" className="profile-link">
                    View Profile <ArrowRight size={16} />
                  </Link>
                  <Link to="/loyalty" className="points-link">
                    <LoyaltyStar size={16} /> My Points
                  </Link>
                  <button onClick={handleLogout} className="logout-link">
                    <LogOut size={16} /> Logout
                  </button>
                </motion.div>
              )}
            </div>
          </div>
          <div className="recommendations-grid">
            {recommendations.map((item, index) => (
              <motion.div
                key={item.id}
                className="recommendation-card"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ scale: 1.02, y: -4 }}
              >
                <img src={item.image} alt={item.name} loading="lazy" />
                <div className="card-content">
                  <h3>{item.name}</h3>
                  <div className="price-rating">
                    <span className="price">{item.price}</span>
                    <div className="rating">
                      <Star size={16} fill="currentColor" />
                      <span>{item.rating}</span>
                    </div>
                  </div>
                  <Link to={`/product/${item.id}`} className="add-to-cart">Add to Cart</Link>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Quick Search and Category Navigation */}
        <motion.section 
          className="search-categories-section"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="search-bar">
            <form onSubmit={handleSearch} className="search-form">
              <Search size={20} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Quick search for toys..."
                className="search-input"
              />
              <button type="submit" className="search-btn">Search</button>
            </form>
          </div>
          <div className="categories-nav">
            <h2>Quick Categories</h2>
            <div className="categories-grid">
              {categories.map((cat, index) => (
                <Link
                  key={cat.name}
                  to={cat.path}
                  className="category-link"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <span className="cat-icon">{cat.icon}</span>
                  <span>{cat.name}</span>
                </Link>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Cart Summary Widget */}
        <motion.aside 
          className="cart-widget"
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="widget-header">
            <ShoppingCart size={24} />
            <h3>Cart Summary</h3>
          </div>
          <div className="cart-details">
            <p>{cartSummary.items} items</p>
            <p className="total">Total: {cartSummary.total}</p>
            <Link to="/cart" className="view-cart-btn">View Cart</Link>
          </div>
        </motion.aside>

        {/* Recent Orders List */}
        <motion.section 
          className="orders-section"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <div className="section-header">
            <h2>Recent Orders</h2>
            <Link to="/orders" className="view-all-link">View All <ArrowRight size={16} /></Link>
          </div>
          <div className="orders-list">
            {recentOrders.map((order, index) => (
              <motion.div
                key={order.id}
                className="order-card"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="order-info">
                  <div className="order-header">
                    <span className="order-id">{order.id}</span>
                    <span className="order-date"><Clock size={16} /> {order.date}</span>
                  </div>
                  <div className="order-details">
                    <div className="order-meta">
                      <p>{order.items} items • {order.total}</p>
                    </div>
                    <span className={`status ${order.status.toLowerCase()}`}>{order.status}</span>
                  </div>
                </div>
                <Link to={order.tracking} className="track-btn">Track Order</Link>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default CustomerDashboard;