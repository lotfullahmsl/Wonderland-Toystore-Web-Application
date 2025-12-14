import { Baby, Check, ChevronRight, Gift, Heart, Paintbrush, Palette, Puzzle, Rocket, ShoppingCart, Sparkles, Star, Trophy } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './Landing.css';

const Landing = () => {
  const navigate = useNavigate();
  const floatingIcons = [
    <Star key="star" size={36} />,
    <Sparkles key="sparkles" size={36} />,
    <Heart key="heart" size={36} />,
    <Gift key="gift" size={36} />,
    <Baby key="baby" size={36} />,
    <Rocket key="rocket" size={36} />,
    <Puzzle key="puzzle" size={36} />,
    <Trophy key="trophy" size={36} />,
    <Paintbrush key="paintbrush" size={36} />,
    <Palette key="palette" size={36} />,
  ];

  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero-section">
        {/* Floating Icons */}
        <div className="floating-icons">
          <div className="icons-track">
            {floatingIcons}
            {floatingIcons}
          </div>
        </div>

        <div className="hero-container">
          <div className="hero-content">
            <h1 className="hero-title">
              Where Tiny<br />
              Joys Begin!
            </h1>
            <p className="hero-subtitle">
              Discover magical toys that spark imagination and create lasting memories for children of all ages. Shop from our curated collection of premium toys and baby care products.
            </p>
            <div className="hero-buttons">
              <button className="hero-btn primary" onClick={() => navigate('/products')}>
                Explore Collections
                <ChevronRight size={20} />
              </button>
              <button className="hero-btn secondary" onClick={() => navigate('/about')}>
                Learn More
              </button>
            </div>
            <div className="hero-stats">
              <div className="stat-item">
                <div className="stat-number">10K+</div>
                <div className="stat-label">Happy Customers</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">500+</div>
                <div className="stat-label">Products</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">4.9★</div>
                <div className="stat-label">Rating</div>
              </div>
            </div>
          </div>
          <div className="hero-image">
            <div className="hero-image-wrapper">
              <img src="https://i.pinimg.com/1200x/0c/22/b9/0c22b90ebc4523b11fc48b1ac9d3b7d7.jpg" alt="Wonderland Dashboard - Premium toy shopping experience" />
              <div className="hero-image-overlay"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section">
        <div className="container">
          <div className="section-header">
            <p className="section-subtitle">What Are You Looking For Today?</p>
            <h2 className="section-title">Browse by categories tailored for every parenting need.</h2>
          </div>

          <div className="categories-grid">
            <div className="category-card red-gradient">
              <div className="category-content">
                <h3>Baby Care</h3>
                <p>And Get 20% off now !</p>
                <button className="category-btn" onClick={() => navigate('/products')}>
                  Shop now <ChevronRight size={16} />
                </button>
              </div>
              <div className="category-image">
                <img src="https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=200&h=150&fit=crop" alt="Baby care products" />
              </div>
            </div>

            <div className="category-card blue-gradient">
              <div className="category-content">
                <h3>Toys & Games</h3>
                <p>And Get 20% off now !</p>
                <button className="category-btn" onClick={() => navigate('/products')}>
                  Shop now <ChevronRight size={16} />
                </button>
              </div>
              <div className="category-image">
                <img src="https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=200&h=150&fit=crop" alt="Colorful toys and games" />
              </div>
            </div>

            <div className="category-card orange-gradient">
              <div className="category-content">
                <h3>Art & Crafts</h3>
                <p>And Get 20% off now !</p>
                <button className="category-btn" onClick={() => navigate('/products')}>
                  Shop now <ChevronRight size={16} />
                </button>
              </div>
              <div className="category-image">
                <img src="https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=200&h=150&fit=crop" alt="Art and craft supplies" />
              </div>
            </div>

            <div className="category-card purple-gradient">
              <div className="category-content">
                <h3>Ride Ons & Scooters</h3>
                <p>And Get 20% off now !</p>
                <button className="category-btn" onClick={() => navigate('/products')}>
                  Shop now <ChevronRight size={16} />
                </button>
              </div>
              <div className="category-image">
                <img src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=200&h=150&fit=crop" alt="Kids ride-on toys" />
              </div>
            </div>

            <div className="category-card green-gradient">
              <div className="category-content">
                <h3>Furniture</h3>
                <p>And Get 20% off now !</p>
                <button className="category-btn" onClick={() => navigate('/products')}>
                  Shop now <ChevronRight size={16} />
                </button>
              </div>
              <div className="category-image">
                <img src="https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=200&h=150&fit=crop" alt="Children furniture" />
              </div>
            </div>

            <div className="category-card yellow-gradient">
              <div className="category-content">
                <h3>Baby Gear</h3>
                <p>And Get 20% off now !</p>
                <button className="category-btn" onClick={() => navigate('/products')}>
                  Shop now <ChevronRight size={16} />
                </button>
              </div>
              <div className="category-image">
                <img src="https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=200&h=150&fit=crop" alt="Baby gear and accessories" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Age Groups Section */}
      <section className="age-groups-section">
        <div className="container">
          <div className="section-header">
            <p className="section-subtitle">Shop by Age</p>
            <h2 className="section-title">Perfect Picks for Every Age</h2>
            <p className="section-description">Because every age brings new adventures and new needs!</p>
          </div>

          <div className="age-groups">
            <div className="age-group red">
              <div className="age-content">
                <h3>0-6</h3>
                <p>Months</p>
              </div>
              <div className="age-icon">🐣</div>
            </div>

            <div className="age-group blue">
              <div className="age-content">
                <h3>6-12</h3>
                <p>Months</p>
              </div>
              <div className="age-icon">🐰</div>
            </div>

            <div className="age-group orange">
              <div className="age-content">
                <h3>1-3</h3>
                <p>Years</p>
              </div>
              <div className="age-icon">🦁</div>
            </div>

            <div className="age-group purple">
              <div className="age-content">
                <h3>3-5</h3>
                <p>Years</p>
              </div>
              <div className="age-icon">🐧</div>
            </div>

            <div className="age-group green">
              <div className="age-content">
                <h3>5+</h3>
                <p>Years</p>
              </div>
              <div className="age-icon">🦄</div>
            </div>
          </div>
        </div>
      </section>

      {/* New Arrivals Section */}
      <section className="new-arrivals-section">
        <div className="container">
          <h2 className="section-title">New arrivals and Trending</h2>

          <div className="products-grid">
            <div className="product-card">
              <div className="product-badge">New</div>
              <div className="product-image">
                <img src="https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=250&h=200&fit=crop" alt="Wooden Rabbit Toy" />
              </div>
              <div className="product-info">
                <h3>Wooden Rabbit</h3>
                <div className="product-rating">
                  <Star size={14} fill="#FFD700" color="#FFD700" />
                  <Star size={14} fill="#FFD700" color="#FFD700" />
                  <Star size={14} fill="#FFD700" color="#FFD700" />
                  <Star size={14} fill="#FFD700" color="#FFD700" />
                  <Star size={14} fill="#FFD700" color="#FFD700" />
                </div>
                <div className="product-price">
                  <span className="current-price">$ 199</span>
                  <span className="original-price">$ 249</span>
                  <span className="discount">20% off</span>
                </div>
                <button className="add-to-cart-btn">
                  <ShoppingCart size={16} />
                  Add to Cart
                </button>
              </div>
            </div>

            <div className="product-card">
              <div className="product-badge">New</div>
              <div className="product-image">
                <img src="https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=250&h=200&fit=crop" alt="Colorful Building Blocks" />
              </div>
              <div className="product-info">
                <h3>Building Blocks Set</h3>
                <div className="product-rating">
                  <Star size={14} fill="#FFD700" color="#FFD700" />
                  <Star size={14} fill="#FFD700" color="#FFD700" />
                  <Star size={14} fill="#FFD700" color="#FFD700" />
                  <Star size={14} fill="#FFD700" color="#FFD700" />
                  <Star size={14} fill="#FFD700" color="#FFD700" />
                </div>
                <div className="product-price">
                  <span className="current-price">$ 299</span>
                  <span className="original-price">$ 399</span>
                  <span className="discount">25% off</span>
                </div>
                <button className="add-to-cart-btn">
                  <ShoppingCart size={16} />
                  Add to Cart
                </button>
              </div>
            </div>

            <div className="product-card">
              <div className="product-badge">New</div>
              <div className="product-image">
                <img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=250&h=200&fit=crop" alt="Baby Soft Toy" />
              </div>
              <div className="product-info">
                <h3>Soft Plush Bear</h3>
                <div className="product-rating">
                  <Star size={14} fill="#FFD700" color="#FFD700" />
                  <Star size={14} fill="#FFD700" color="#FFD700" />
                  <Star size={14} fill="#FFD700" color="#FFD700" />
                  <Star size={14} fill="#FFD700" color="#FFD700" />
                  <Star size={14} fill="#FFD700" color="#FFD700" />
                </div>
                <div className="product-price">
                  <span className="current-price">$ 149</span>
                  <span className="original-price">$ 199</span>
                  <span className="discount">25% off</span>
                </div>
                <button className="add-to-cart-btn">
                  <ShoppingCart size={16} />
                  Add to Cart
                </button>
              </div>
            </div>

            <div className="product-card">
              <div className="product-badge">New</div>
              <div className="product-image">
                <img src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=250&h=200&fit=crop" alt="Kids Scooter" />
              </div>
              <div className="product-info">
                <h3>Kids Scooter</h3>
                <div className="product-rating">
                  <Star size={14} fill="#FFD700" color="#FFD700" />
                  <Star size={14} fill="#FFD700" color="#FFD700" />
                  <Star size={14} fill="#FFD700" color="#FFD700" />
                  <Star size={14} fill="#FFD700" color="#FFD700" />
                  <Star size={14} fill="#FFD700" color="#FFD700" />
                </div>
                <div className="product-price">
                  <span className="current-price">$ 899</span>
                  <span className="original-price">$ 1199</span>
                  <span className="discount">25% off</span>
                </div>
                <button className="add-to-cart-btn">
                  <ShoppingCart size={16} />
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Wonderland Section */}
      <section className="why-toyland-section">
        <div className="container">
          <div className="why-toyland-content">
            <div className="why-toyland-image">
              <img src="https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=500&h=400&fit=crop" alt="Happy children playing with colorful toys" />
            </div>
            <div className="why-toyland-text">
              <h2>Why Wonderland ?</h2>
              <p>
                At <span className="brand-highlight">Wonderland</span>, we're on a mission to bring joy and wonder to every child.
                From baby care essentials to fun-packed toys, our products are handpicked and parent-approved.
                We're proud to be a homegrown Indian brand serving families across the country with playfulness, trust, and care.
              </p>

              <div className="features-list">
                <div className="feature-item">
                  <Check size={20} className="check-icon" />
                  <span>Pediatrician-Approved Products</span>
                </div>
                <div className="feature-item">
                  <Check size={20} className="check-icon" />
                  <span>Eco-Friendly & Toxin-Free Materials</span>
                </div>
                <div className="feature-item">
                  <Check size={20} className="check-icon" />
                  <span>Carefully Curated by Parents</span>
                </div>
                <div className="feature-item">
                  <Check size={20} className="check-icon" />
                  <span>Fast & Safe Pan-India Delivery</span>
                </div>
              </div>

              <button className="contact-btn">Contact us</button>
            </div>
          </div>
        </div>
      </section>

      {/* Special Offers Section */}
      <section className="offers-section">
        <div className="container">
          <div className="section-header">
            <p className="section-subtitle">Limited Time Offers</p>
            <h2 className="section-title">Don't Miss Out on Amazing Deals!</h2>
          </div>

          <div className="offers-grid">
            <div className="offer-card">
              <div className="offer-badge">20% OFF</div>
              <h3>Electronic Toys</h3>
              <p>Use code: <strong>TOY20</strong></p>
              <p className="offer-expiry">Expires Dec 31, 2025</p>
              <button className="offer-btn" onClick={() => navigate('/promotions')}>
                View Deals <ChevronRight size={16} />
              </button>
            </div>

            <div className="offer-card">
              <div className="offer-badge">FREE SHIPPING</div>
              <h3>Orders Over $50</h3>
              <p>Use code: <strong>FREESHIP</strong></p>
              <p className="offer-expiry">Limited Time Only</p>
              <button className="offer-btn" onClick={() => navigate('/promotions')}>
                View Deals <ChevronRight size={16} />
              </button>
            </div>

            <div className="offer-card">
              <div className="offer-badge">BUY 2 GET 1</div>
              <h3>Board Games</h3>
              <p>Use code: <strong>GAME3</strong></p>
              <p className="offer-expiry">Expires Jan 15, 2026</p>
              <button className="offer-btn" onClick={() => navigate('/promotions')}>
                View Deals <ChevronRight size={16} />
              </button>
            </div>
          </div>

          {/* View All Promotions Button */}
          <div style={{ textAlign: 'center', marginTop: '40px' }}>
            <button
              onClick={() => navigate('/promotions')}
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
              🎁 View All Promotions
              <ChevronRight size={22} />
            </button>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="newsletter-section">
        <div className="container">
          <div className="newsletter-content">
            <h2>Join the Wonderland Family!</h2>
            <p>Subscribe to get exclusive deals, new arrivals, and parenting tips delivered to your inbox.</p>

            <div className="newsletter-form">
              <input
                type="email"
                placeholder="Enter your email"
                className="email-input"
              />
              <button className="subscribe-btn">Subscribe</button>
            </div>

            <div className="cta-buttons">
              <button className="cta-btn primary" onClick={() => navigate('/products')}>
                <ShoppingCart size={20} />
                Start Shopping
              </button>
              <button className="cta-btn secondary" onClick={() => navigate('/register')}>
                Create Account
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <div className="container">
          <div className="section-header">
            <p className="section-subtitle">What Parents Say</p>
            <h2 className="section-title">Happy Families, Happy Kids!</h2>
          </div>

          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="testimonial-stars">
                <Star size={20} fill="#FFD93D" color="#FFD93D" />
                <Star size={20} fill="#FFD93D" color="#FFD93D" />
                <Star size={20} fill="#FFD93D" color="#FFD93D" />
                <Star size={20} fill="#FFD93D" color="#FFD93D" />
                <Star size={20} fill="#FFD93D" color="#FFD93D" />
              </div>
              <p className="testimonial-text">
                "Wonderland has the best selection of educational toys! My kids love everything we've bought. The quality is amazing and delivery was super fast!"
              </p>
              <div className="testimonial-author">
                <div className="author-avatar">👩</div>
                <div className="author-info">
                  <h4>Sarah Johnson</h4>
                  <p>Mom of 2</p>
                </div>
              </div>
            </div>

            <div className="testimonial-card">
              <div className="testimonial-stars">
                <Star size={20} fill="#FFD93D" color="#FFD93D" />
                <Star size={20} fill="#FFD93D" color="#FFD93D" />
                <Star size={20} fill="#FFD93D" color="#FFD93D" />
                <Star size={20} fill="#FFD93D" color="#FFD93D" />
                <Star size={20} fill="#FFD93D" color="#FFD93D" />
              </div>
              <p className="testimonial-text">
                "Safe, eco-friendly toys at great prices! The loyalty program is fantastic. My daughter's birthday party was a hit thanks to Wonderland!"
              </p>
              <div className="testimonial-author">
                <div className="author-avatar">👨</div>
                <div className="author-info">
                  <h4>Michael Chen</h4>
                  <p>Dad of 3</p>
                </div>
              </div>
            </div>

            <div className="testimonial-card">
              <div className="testimonial-stars">
                <Star size={20} fill="#FFD93D" color="#FFD93D" />
                <Star size={20} fill="#FFD93D" color="#FFD93D" />
                <Star size={20} fill="#FFD93D" color="#FFD93D" />
                <Star size={20} fill="#FFD93D" color="#FFD93D" />
                <Star size={20} fill="#FFD93D" color="#FFD93D" />
              </div>
              <p className="testimonial-text">
                "Customer service is outstanding! They helped me find the perfect gift for my nephew. Will definitely shop here again!"
              </p>
              <div className="testimonial-author">
                <div className="author-avatar">👩</div>
                <div className="author-info">
                  <h4>Emily Rodriguez</h4>
                  <p>Aunt & Teacher</p>
                </div>
              </div>
            </div>
          </div>

          <div className="trust-badges">
            <div className="trust-badge">
              <div className="badge-icon">✓</div>
              <div className="badge-text">
                <h4>Safe & Certified</h4>
                <p>All toys meet safety standards</p>
              </div>
            </div>
            <div className="trust-badge">
              <div className="badge-icon">🚚</div>
              <div className="badge-text">
                <h4>Free Shipping</h4>
                <p>On orders over $50</p>
              </div>
            </div>
            <div className="trust-badge">
              <div className="badge-icon">↩️</div>
              <div className="badge-text">
                <h4>Easy Returns</h4>
                <p>30-day return policy</p>
              </div>
            </div>
            <div className="trust-badge">
              <div className="badge-icon">💳</div>
              <div className="badge-text">
                <h4>Secure Payment</h4>
                <p>100% protected checkout</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;
