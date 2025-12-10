import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, User, ShoppingBag, Search, Grid, Award, Users, Baby, Star } from 'lucide-react';
import './Landing.css'; // Import the dedicated CSS

// All provided images from Toyland.com.pk (unique, direct CDN links for visibility)
const allToylandImages = [
  'https://toyland.com.pk/cdn/shop/files/Untitleddesign_1170x.webp?v=1754702483', // Plush bunny monsters set
  'https://toyland.com.pk/cdn/shop/files/WhatsAppImage2025-07-20at3.48.28PM_1270x.webp?v=1754704450', // Pink doll
  'https://toyland.com.pk/cdn/shop/files/4b9cf3cb55d122c5df071298949a4d79.jpg_720x720q80_720x.webp?v=1754704278', // Hot Wheels cars
  'https://toyland.com.pk/cdn/shop/products/4f72ef407a93fc57fceafc9f29d1ea42_540x_86c55a48-02c1-4e37-b9c6-44d17910c4d4_290x.gif?v=1754942212', // Dancing cactus GIF
  'https://toyland.com.pk/cdn/shop/files/8-5-inch-lcd-writing-tablet-pad-paperless-digital-write-drawing-dssplt-1807-21-dssplt_16_570x.webp?v=1754942925', // LCD drawing tablet
  'https://toyland.com.pk/cdn/shop/files/photo-1567646303972-f7de3a9c0a05_940x.webp?v=1754948223', // Rubik's cube
  'https://toyland.com.pk/cdn/shop/files/834a225a801be83568b1ee6b6d6cb32f.jpg_720x720q80_720x.webp?v=1754952033', // New: Toy car set (boys theme)
];

// Category images (using thematic matches from allToylandImages)
const categoryImages = {
  girls: allToylandImages[1], // Pink doll for girls
  boys: allToylandImages[6], // New toy car for boys
  toddlers: allToylandImages[4], // LCD tablet for toddlers
  bestSellers: allToylandImages[5], // Rubik's cube for best sellers
};

// Featured toys (expanded to 6 to showcase more images, all visible)
const featuredToys = [
  { 
    name: 'Colorful Plush Monsters', 
    image: allToylandImages[0], // Plush set
    price: '$19.99' 
  },
  { 
    name: 'Dancing Cactus Toy', 
    image: allToylandImages[3], // Animated GIF
    price: '$24.99' 
  },
  { 
    name: 'Hot Wheels Car Set', 
    image: allToylandImages[2], // Cars
    price: '$14.99' 
  },
  { 
    name: 'Super Toy Car Collection', 
    image: allToylandImages[6], // New toy car
    price: '$29.99' 
  },
  { 
    name: 'Educational Puzzle Cube', 
    image: allToylandImages[5], // Rubik's
    price: '$16.99' 
  },
  { 
    name: 'Digital Drawing Pad', 
    image: allToylandImages[4], // LCD tablet
    price: '$22.99' 
  },
];

const categories = [
  { name: 'Girls Toys', path: '/girls', image: categoryImages.girls, icon: Users },
  { name: 'Boys Toys', path: '/boys', image: categoryImages.boys, icon: Users },
  { name: 'Toddlers', path: '/toddlers', image: categoryImages.toddlers, icon: Baby },
  { name: 'Best Sellers', path: '/best-sellers', image: categoryImages.bestSellers, icon: Award },
];

const quickLinks = [
  { name: 'All Products', path: '/products', icon: Grid },
  { name: 'New Arrivals', path: '/new', icon: ShoppingBag },
  { name: 'Search Toys', path: '/search', icon: Search },
];

const Landing = () => {
  return (
    <>
      {/* Hero Section with Store Tagline and Featured Toys */}
      <section className="hero-section">
        <div className="container">
          <motion.div 
            className="hero-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="hero-title">Your One-Stop Toy Wonderland!</h1>
            <p className="hero-subtitle">Discover endless joy with our magical collection of toys for every adventure!</p>
            <Link to="/login" className="hero-cta">
              Shop Now <ArrowRight size={20} />
            </Link>
          </motion.div>
          {/* Featured Toys in Hero - Now shows 6 for all images */}
          <motion.div 
            className="featured-toys"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="featured-grid">
              {featuredToys.map((toy, index) => (
                <motion.div
                  key={toy.name}
                  className="featured-toy-card"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <img src={toy.image} alt={toy.name} className="toy-image" loading="lazy" />
                  <div className="toy-info">
                    <h4 className="toy-name">{toy.name}</h4>
                    <p className="toy-price">{toy.price}</p>
                    <div className="toy-rating">
                      <Star size={16} fill="currentColor" className="star-icon" />
                      <span>4.8</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Category Highlights */}
      <section className="category-section">
        <div className="container">
          <motion.h2 
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Explore Categories
          </motion.h2>
          <div className="categories-grid">
            {categories.map((category, index) => (
              <motion.div
                key={category.name}
                className="category-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <img src={category.image} alt={category.name} className="category-image" loading="lazy" />
                <div className="category-content">
                  <Link to={category.path}>
                    <h3 className="category-title">{category.name}</h3>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="quick-links-section">
        <div className="container">
          <motion.h2 
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Quick Links
          </motion.h2>
          <div className="quick-links-grid">
            {quickLinks.map((link, index) => {
              const Icon = link.icon;
              return (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Link to={link.path} className="quick-link">
                    <Icon size={20} />
                    <span>{link.name}</span>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA for Login/Register */}
      <section className="cta-section">
        <div className="container">
          <motion.div 
            className="cta-content"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="cta-title">Ready to Start Shopping?</h2>
            <p style={{ fontSize: '1.125rem', opacity: 0.9 }}>Join thousands of happy parents and kids today!</p>
            <div className="cta-buttons">
              <Link to="/login" className="cta-button cta-login">
                <User size={20} />
                Login
              </Link>
              <Link to="/register" className="cta-button cta-register">
                <ShoppingBag size={20} />
                Register & Save
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Landing;