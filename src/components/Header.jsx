import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShoppingCart, 
  User, 
  Search, 
  Menu, 
  X, 
  Heart,
  Home,
  Grid,
  Award,
  Users,
  Baby,
  Settings,
  LogOut,
  LogIn
} from 'lucide-react';
import './Header.css';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [cartCount] = useState(3); // Replace with actual cart state
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();
  const accountRef = useRef(null);

  useEffect(() => {
    // Check auth status (in real app, use context/Redux)
    const token = localStorage.getItem('token') || localStorage.getItem('rememberMe');
    setIsLoggedIn(!!token);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (accountRef.current && !accountRef.current.contains(event.target)) {
        setIsAccountMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navItems = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'Collections', path: '/collections', icon: Grid },
    { name: 'All Products', path: '/products', icon: Award },
    { name: 'Best Sellers', path: '/best-sellers', icon: Award },
    { name: 'Girls', path: '/girls', icon: Users },
    { name: 'Boys', path: '/boys', icon: Users },
    { name: 'Toddlers', path: '/toddlers', icon: Baby },
  ];

  const accountMenuItems = [
    { name: 'Edit Profile', path: '/profile', icon: User },
    { name: 'Settings', path: '/settings', icon: Settings },
    { name: 'Logout', path: '/login', icon: LogOut, onClick: () => {
      // Add logout logic here (e.g., clear localStorage, auth context)
      localStorage.removeItem('token');
      localStorage.removeItem('rememberMe');
      setIsLoggedIn(false);
      setIsAccountMenuOpen(false);
    } },
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${searchQuery}`);
      setSearchQuery('');
    }
  };

  const handleAccountToggle = () => {
    setIsAccountMenuOpen(!isAccountMenuOpen);
  };

  const handleAccountItemClick = (path, customOnClick) => {
    if (customOnClick) customOnClick();
    else navigate(path);
    setIsAccountMenuOpen(false);
  };

  const handleLoginClick = () => {
    navigate('/login');
  };

  return (
    <>
      {/* Top Banner */}
      <motion.div 
        className="top-banner"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="banner-content">
          <p>🎉 Get 15% OFF - Use Code <strong>OFF15TL</strong> | Free Delivery On Orders Above 2999!</p>
        </div>
      </motion.div>

      {/* Main Header */}
      <motion.header 
        className={`header ${isScrolled ? 'header-scrolled' : ''}`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <div className="header-container">
          {/* Logo */}
          <Link to="/" className="logo">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="logo-text">
                <span className="logo-t">T</span>
                <span className="logo-o">O</span>
                <span className="logo-y">Y</span>
                <span className="logo-l">L</span>
                <span className="logo-a">A</span>
                <span className="logo-n">N</span>
                <span className="logo-d">D</span>
              </span>
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="desktop-nav">
            {navItems.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
              >
                <Link to={item.path} className="nav-link">
                  {item.name}
                </Link>
              </motion.div>
            ))}
          </nav>

          {/* Unified Search Bar (Desktop) */}
          <form className="search-form desktop-search" onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search for toys..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </form>

          {/* Actions */}
          <div className="header-actions">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="icon-button"
              onClick={() => navigate('/wishlist')}
            >
              <Heart size={22} />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="icon-button cart-button"
              onClick={() => navigate('/cart')}
            >
              <ShoppingCart size={22} />
              {cartCount > 0 && (
                <span className="cart-badge">{cartCount}</span>
              )}
            </motion.button>

            {/* Conditional Account/Login Button */}
            {isLoggedIn ? (
              <div className="account-container" ref={accountRef}>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="icon-button account-button"
                  onClick={handleAccountToggle}
                >
                  <User size={22} />
                </motion.button>
                <AnimatePresence>
                  {isAccountMenuOpen && (
                    <motion.div
                      className="account-dropdown"
                      initial={{ opacity: 0, y: -10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                    >
                      {accountMenuItems.map((item, index) => (
                        <button
                          key={item.name}
                          className="dropdown-item"
                          onClick={() => handleAccountItemClick(item.path, item.onClick)}
                        >
                          <item.icon size={18} />
                          <span>{item.name}</span>
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="icon-button login-button"
                onClick={handleLoginClick}
              >
                <LogIn size={22} />
              </motion.button>
            )}

            {/* Mobile Menu Toggle */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="mobile-menu-toggle"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </motion.button>
          </div>
        </div>

        {/* Mobile Search Bar (Only Shows on Mobile) */}
        <AnimatePresence mode="wait">
          {window.innerWidth < 768 && (
            <motion.form 
              className="search-form mobile-search" 
              onSubmit={handleSearch}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <input
                type="text"
                placeholder="Search for toys..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
            </motion.form>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              className="mobile-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              className="mobile-menu"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
            >
              <div className="mobile-menu-content">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.name}
                      to={item.path}
                      className="mobile-nav-link"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <Icon size={20} />
                      <span>{item.name}</span>
                    </Link>
                  );
                })}
                {/* Mobile Account/Login Section */}
                <div className="mobile-account-section">
                  <h4>{isLoggedIn ? 'Account' : 'Get Started'}</h4>
                  {isLoggedIn ? (
                    accountMenuItems.map((item) => {
                      const Icon = item.icon;
                      return (
                        <button
                          key={item.name}
                          className="mobile-account-item"
                          onClick={() => handleAccountItemClick(item.path, item.onClick)}
                        >
                          <Icon size={20} />
                          <span>{item.name}</span>
                        </button>
                      );
                    })
                  ) : (
                    <button
                      className="mobile-account-item"
                      onClick={() => {
                        handleLoginClick();
                        setIsMobileMenuOpen(false);
                      }}
                    >
                      <LogIn size={20} />
                      <span>Login / Register</span>
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;