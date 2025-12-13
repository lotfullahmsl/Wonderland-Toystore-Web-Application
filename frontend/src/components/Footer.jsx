import {
    Award,
    Facebook,
    Gift,
    Heart,
    HelpCircle,
    Home,
    Instagram,
    Mail,
    MapPin,
    MessageCircle,
    Phone,
    RotateCcw,
    ShoppingBag,
    Star,
    Tag,
    Truck,
    Twitter
} from 'lucide-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-wave">
                <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
                    <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" opacity=".25" className="wave-fill"></path>
                    <path d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z" opacity=".5" className="wave-fill"></path>
                    <path d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z" className="wave-fill"></path>
                </svg>
            </div>

            <div className="footer-container">
                <div className="footer-grid">
                    {/* About Section */}
                    <div className="footer-column">
                        <h3 className="footer-title">
                            <Star className="title-icon" size={28} />
                            Wonderland
                        </h3>
                        <p className="footer-text">
                            Your magical destination for quality toys and baby products!
                            Bringing smiles to families since 2025.
                        </p>
                        <div className="social-links">
                            <a href="#" className="social-link facebook">
                                <Facebook size={20} />
                            </a>
                            <a href="#" className="social-link instagram">
                                <Instagram size={20} />
                            </a>
                            <a href="#" className="social-link twitter">
                                <Twitter size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="footer-column">
                        <h4 className="footer-heading">
                            <Gift size={20} className="heading-icon" />
                            Quick Links
                        </h4>
                        <ul className="footer-links">
                            <li>
                                <a href="/products">
                                    <ShoppingBag size={16} className="link-icon" />
                                    Shop All
                                </a>
                            </li>
                            <li>
                                <a href="/promotions">
                                    <Tag size={16} className="link-icon" />
                                    Promotions
                                </a>
                            </li>
                            <li>
                                <a href="/loyalty">
                                    <Award size={16} className="link-icon" />
                                    Loyalty Program
                                </a>
                            </li>
                            <li>
                                <a href="/about">
                                    <Home size={16} className="link-icon" />
                                    About Us
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Customer Service */}
                    <div className="footer-column">
                        <h4 className="footer-heading">
                            <Heart size={20} className="heading-icon" />
                            Help & Support
                        </h4>
                        <ul className="footer-links">
                            <li>
                                <a href="/contact">
                                    <MessageCircle size={16} className="link-icon" />
                                    Contact Us
                                </a>
                            </li>
                            <li>
                                <a href="/shipping">
                                    <Truck size={16} className="link-icon" />
                                    Shipping Info
                                </a>
                            </li>
                            <li>
                                <a href="/returns">
                                    <RotateCcw size={16} className="link-icon" />
                                    Returns
                                </a>
                            </li>
                            <li>
                                <a href="/faq">
                                    <HelpCircle size={16} className="link-icon" />
                                    FAQ
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="footer-column">
                        <h4 className="footer-heading">
                            <Mail size={20} className="heading-icon" />
                            Get in Touch
                        </h4>
                        <div className="contact-info">
                            <div className="contact-item">
                                <div className="contact-icon">
                                    <Mail size={18} />
                                </div>
                                <span>support@wonderland.com</span>
                            </div>
                            <div className="contact-item">
                                <div className="contact-icon">
                                    <Phone size={18} />
                                </div>
                                <span>+1 (555) 123-4567</span>
                            </div>
                            <div className="contact-item">
                                <div className="contact-icon">
                                    <MapPin size={18} />
                                </div>
                                <span>123 Toy Street, Fun City</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <div className="footer-bottom-content">
                        <p className="copyright">
                            Made with <Heart size={16} className="heart-icon" /> © 2025 Wonderland Toystore
                        </p>
                        <div className="footer-bottom-links">
                            <a href="/privacy">Privacy Policy</a>
                            <span className="separator">•</span>
                            <a href="/terms">Terms of Service</a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
