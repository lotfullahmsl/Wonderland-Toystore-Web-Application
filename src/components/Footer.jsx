import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Facebook, 
  Instagram, 
  Twitter, 
  Youtube,
  Mail,
  Phone,
  MapPin,
  Send,
  Heart
} from 'lucide-react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'About Us', path: '/about' },
    { name: 'Contact Us', path: '/contact' },
    { name: 'Track Order', path: '/track-order' },
    { name: 'FAQs', path: '/faqs' },
  ];

  const categories = [
    { name: 'Girls Toys', path: '/girls' },
    { name: 'Boys Toys', path: '/boys' },
    { name: 'Toddlers', path: '/toddlers' },
    { name: 'Best Sellers', path: '/best-sellers' },
  ];

  const policies = [
    { name: 'Privacy Policy', path: '/privacy-policy' },
    { name: 'Terms & Conditions', path: '/terms' },
    { name: 'Return Policy', path: '/return-policy' },
    { name: 'Shipping Policy', path: '/shipping-policy' },
  ];

  const socialLinks = [
    { icon: Facebook, url: 'https://facebook.com', color: '#1877F2' },
    { icon: Instagram, url: 'https://instagram.com', color: '#E4405F' },
    { icon: Twitter, url: 'https://twitter.com', color: '#1DA1F2' },
    { icon: Youtube, url: 'https://youtube.com', color: '#FF0000' },
  ];

  return (
    <footer className="footer">
      {/* Newsletter Section */}
      <div className="newsletter-section">
        <div className="container">
          <motion.div 
            className="newsletter-content"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="newsletter-text">
              <h3>Join Our Toy Club! 🎉</h3>
              <p>Subscribe for exclusive deals, new arrivals, and fun surprises!</p>
            </div>
            <form className="newsletter-form">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="newsletter-input"
                required
              />
              <motion.button
                type="submit"
                className="newsletter-button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Send size={18} />
                Subscribe
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="footer-main">
        <div className="container">
          <div className="footer-grid">
            {/* Company Info */}
            <motion.div 
              className="footer-column"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h4 className="footer-logo">
                <span className="logo-text">
                  <span className="logo-t">T</span>
                  <span className="logo-o">O</span>
                  <span className="logo-y">Y</span>
                  <span className="logo-l">L</span>
                  <span className="logo-a">A</span>
                  <span className="logo-n">N</span>
                  <span className="logo-d">D</span>
                </span>
              </h4>
              <p className="footer-description">
                Your one-stop toy wonderland! Bringing smiles to children with quality toys, games, and endless fun.
              </p>
              <div className="social-links">
                {socialLinks.map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <motion.a
                      key={index}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-link"
                      style={{ '--hover-color': social.color }}
                      whileHover={{ scale: 1.1, y: -3 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <Icon size={20} />
                    </motion.a>
                  );
                })}
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div 
              className="footer-column"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h4 className="footer-title">Quick Links</h4>
              <ul className="footer-links">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <Link to={link.path} className="footer-link">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Categories */}
            <motion.div 
              className="footer-column"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <h4 className="footer-title">Shop By Category</h4>
              <ul className="footer-links">
                {categories.map((category) => (
                  <li key={category.name}>
                    <Link to={category.path} className="footer-link">
                      {category.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Contact Info */}
            <motion.div 
              className="footer-column"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <h4 className="footer-title">Contact Us</h4>
              <ul className="contact-info">
                <li>
                  <MapPin size={18} />
                  <span>123 Toy Street, Wonderland City</span>
                </li>
                <li>
                  <Phone size={18} />
                  <span>+92 300 1234567</span>
                </li>
                <li>
                  <Mail size={18} />
                  <span>hello@toyland.com</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-content">
            <p className="copyright">
              © {currentYear} Toyland. Made with <Heart size={14} className="heart-icon" /> for kids everywhere
            </p>
            <div className="policy-links">
              {policies.map((policy, index) => (
                <span key={policy.name}>
                  <Link to={policy.path} className="policy-link">
                    {policy.name}
                  </Link>
                  {index < policies.length - 1 && <span className="separator">|</span>}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;