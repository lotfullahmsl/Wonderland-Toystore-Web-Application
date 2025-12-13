import { ChevronDown, Heart, Search, ShoppingCart } from 'lucide-react';
import './Header.css';

const Header = () => {
    return (
        <header className="header">
            {/* Top Navigation Bar */}
            <div className="header-top">
                <div className="header-container">
                    {/* Logo */}
                    <div className="logo">
                        <span className="logo-text">Wonderland</span>
                    </div>

                    {/* Main Navigation */}
                    <nav className="nav-menu">
                        <a href="/" className="nav-link">Trending now</a>
                        <a href="/products" className="nav-link">New arrivals</a>
                        <div className="nav-dropdown">
                            <a href="/products" className="nav-link">
                                Best sellers <ChevronDown size={16} />
                            </a>
                        </div>
                        <div className="nav-dropdown">
                            <a href="/products" className="nav-link">
                                Shop by age <ChevronDown size={16} />
                            </a>
                        </div>
                        <div className="nav-dropdown">
                            <a href="/products" className="nav-link">
                                Shop by brand <ChevronDown size={16} />
                            </a>
                        </div>
                        <a href="/contact" className="nav-link">Contact us</a>
                    </nav>

                    {/* Action Icons */}
                    <div className="header-actions">
                        <button className="action-btn">
                            <Search size={20} />
                        </button>
                        <button className="action-btn">
                            <Heart size={20} />
                        </button>
                        <button className="action-btn">
                            <ShoppingCart size={20} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Bottom Category Bar */}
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
        </header>
    );
};

export default Header;
