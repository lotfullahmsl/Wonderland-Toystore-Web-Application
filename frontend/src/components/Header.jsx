import { ChevronDown, Heart, LogOut, Search, ShoppingCart, User } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import './Header.css';

const Header = () => {
    const { user, isAuthenticated, logout } = useAuth();
    const { cartCount } = useCart();
    const navigate = useNavigate();
    const [showUserMenu, setShowUserMenu] = useState(false);

    const handleLogout = async () => {
        try {
            await logout();
            setShowUserMenu(false);
            navigate('/');
        } catch (error) {
            console.error('Logout failed:', error);
        }
    };

    const handleProfileClick = () => {
        setShowUserMenu(false);
        navigate('/profile');
    };

    const handleLoginClick = () => {
        setShowUserMenu(false);
        navigate('/login');
    };

    // Check if user is admin
    const isAdmin = user?.role === 'admin';

    return (
        <header className="header">
            {/* Top Navigation Bar */}
            <div className="header-top">
                <div className="header-container">
                    {/* Logo */}
                    <div className="logo">
                        <span className="logo-text">Wonderland</span>
                    </div>

                    {/* Admin Navigation - Only show for admins */}
                    {isAdmin ? (
                        <nav className="nav-menu">
                            <a href="/admin" className="nav-link" style={{ color: '#E53E3E', fontWeight: '600' }}>📊 Dashboard</a>
                            <a href="/admin/inventory" className="nav-link">📦 Inventory</a>
                            <a href="/admin/orders" className="nav-link">🛒 Orders</a>
                            <a href="/admin/reports" className="nav-link">📈 Reports</a>
                            <a href="/admin/analytics" className="nav-link" style={{ color: '#3182CE', fontWeight: '600' }}>📊 Analytics</a>
                            <a href="/admin/suppliers" className="nav-link">🏭 Suppliers</a>
                            <a href="/promotions" className="nav-link" style={{ color: '#FF6B47', fontWeight: '600' }}>🎁 Promotions</a>
                            <a href="/admin/ai-insights" className="nav-link" style={{ color: '#805AD5', fontWeight: '600' }}>🤖 AI Insights</a>
                        </nav>
                    ) : (
                        /* Customer Navigation - Only show for customers */
                        <nav className="nav-menu">
                            <a href="/" className="nav-link">Trending now</a>
                            <a href="/products" className="nav-link">New arrivals</a>
                            <a href="/deals" className="nav-link" style={{ color: '#E53E3E', fontWeight: '600' }}>🎁 Deals</a>
                            <a href="/loyalty" className="nav-link" style={{ color: '#FFD700', fontWeight: '600' }}>⭐ Rewards</a>
                            <div className="nav-dropdown">
                                <a href="/products" className="nav-link">
                                    Shop by age <ChevronDown size={16} />
                                </a>
                            </div>
                            <a href="/contact" className="nav-link">Contact us</a>
                        </nav>
                    )}

                    {/* Action Icons */}
                    <div className="header-actions">
                        {/* Show admin indicator badge */}
                        {isAdmin && (
                            <div style={{
                                padding: '6px 12px',
                                background: 'linear-gradient(135deg, #805AD5, #B794F6)',
                                color: 'white',
                                borderRadius: '20px',
                                fontSize: '12px',
                                fontWeight: 'bold',
                                marginRight: '10px',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '5px'
                            }}>
                                🛠️ Admin
                            </div>
                        )}

                        {/* Only show cart/wishlist for customers */}
                        {!isAdmin && (
                            <>
                                <button className="action-btn">
                                    <Search size={20} />
                                </button>
                                <button className="action-btn">
                                    <Heart size={20} />
                                </button>
                                <button className="action-btn" onClick={() => navigate('/cart')} style={{ position: 'relative' }}>
                                    <ShoppingCart size={20} />
                                    {cartCount > 0 && (
                                        <span style={{
                                            position: 'absolute',
                                            top: '-6px',
                                            right: '-6px',
                                            background: 'linear-gradient(135deg, #E53E3E, #FF6B47)',
                                            color: 'white',
                                            borderRadius: '50%',
                                            width: '20px',
                                            height: '20px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            fontSize: '11px',
                                            fontWeight: 'bold',
                                            border: '2px solid white'
                                        }}>
                                            {cartCount > 99 ? '99+' : cartCount}
                                        </span>
                                    )}
                                </button>
                            </>
                        )}

                        {/* User Menu Dropdown */}
                        <div className="user-menu-wrapper">
                            <button
                                className="action-btn user-menu-btn"
                                onClick={() => setShowUserMenu(!showUserMenu)}
                                title={isAuthenticated ? 'Account' : 'Login'}
                            >
                                <User size={20} />
                            </button>

                            {showUserMenu && (
                                <>
                                    <div className="user-menu-overlay" onClick={() => setShowUserMenu(false)} />
                                    <div className="user-menu-dropdown">
                                        {isAuthenticated ? (
                                            <>
                                                <button className="menu-item" onClick={() => {
                                                    setShowUserMenu(false);
                                                    navigate(isAdmin ? '/admin' : '/dashboard');
                                                }}>
                                                    <User size={18} />
                                                    <span>{isAdmin ? 'Admin Dashboard' : 'Dashboard'}</span>
                                                </button>
                                                {!isAdmin && (
                                                    <button className="menu-item" onClick={handleProfileClick}>
                                                        <User size={18} />
                                                        <span>Profile</span>
                                                    </button>
                                                )}
                                                <button className="menu-item logout-item" onClick={handleLogout}>
                                                    <LogOut size={18} />
                                                    <span>Logout</span>
                                                </button>
                                            </>
                                        ) : (
                                            <button className="menu-item" onClick={handleLoginClick}>
                                                <User size={18} />
                                                <span>Login</span>
                                            </button>
                                        )}
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Category Bar - Only show for customers */}
            {!isAdmin && (
                <div className="header-bottom">
                    <div className="header-container">
                        <nav className="category-menu">
                            <div className="category-dropdown">
                                <a href="/category/baby-care" className="category-link">
                                    Baby care <ChevronDown size={14} />
                                </a>
                            </div>
                            <div className="category-dropdown">
                                <a href="/category/toys-games" className="category-link">
                                    Toys & games <ChevronDown size={14} />
                                </a>
                            </div>
                            <div className="category-dropdown">
                                <a href="/category/art-craft" className="category-link">
                                    Art & Craft <ChevronDown size={14} />
                                </a>
                            </div>
                            <div className="category-dropdown">
                                <a href="/category/ride-ons" className="category-link">
                                    Ride On's & Scooter's <ChevronDown size={14} />
                                </a>
                            </div>
                            <div className="category-dropdown">
                                <a href="/category/furniture" className="category-link">
                                    Furniture <ChevronDown size={14} />
                                </a>
                            </div>
                            <div className="category-dropdown">
                                <a href="/category/baby-gear" className="category-link">
                                    Baby gear <ChevronDown size={14} />
                                </a>
                            </div>
                        </nav>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Header;
