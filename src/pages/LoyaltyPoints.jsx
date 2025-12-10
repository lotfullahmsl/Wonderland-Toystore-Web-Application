// src/pages/LoyaltyPoints.jsx
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Crown, Gift, ShoppingCart, Award, ArrowLeft, CheckCircle, DollarSign, IndianRupee } from 'lucide-react';
import './LoyaltyPoints.css'; // Self-contained CSS

// Mock LoyaltyService (encapsulates logic - in real app, this could be a custom hook or service class)
const LoyaltyService = {
  calculatePoints: (totalSpent) => Math.floor(totalSpent / 10), // 1 point per $10
  getTier: (points) => {
    if (points >= 1000) return { name: 'Gold', perks: ['Exclusive discounts', 'Free shipping', 'Priority support'] };
    if (points >= 500) return { name: 'Silver', perks: ['10% off select items', 'Free shipping'] };
    return { name: 'Bronze', perks: ['5% off first purchase'] };
  },
  getProgressToNextTier: (points) => {
    const nextTierPoints = points >= 500 ? 1000 : 500;
    return ((points / nextTierPoints) * 100).toFixed(1);
  },
  redeemableToys: (points) => [
    { id: 1, name: 'Magic Unicorn Plush', cost: 50, image: 'https://toyland.com.pk/cdn/shop/files/Untitleddesign_1170x.webp?v=1754702483' },
    { id: 2, name: 'Dancing Cactus Toy', cost: 100, image: 'https://toyland.com.pk/cdn/shop/products/4f72ef407a93fc57fceafc9f29d1ea42_540x_86c55a48-02c1-4e37-b9c6-44d17910c4d4_290x.gif?v=1754942212' },
    { id: 3, name: 'Hot Wheels Set', cost: 75, image: 'https://toyland.com.pk/cdn/shop/files/4b9cf3cb55d122c5df071298949a4d79.jpg_720x720q80_720x.webp?v=1754704278' },
  ].filter(toy => toy.cost <= points),
  applyDiscount: (points, cartTotal) => {
    const tier = LoyaltyService.getTier(points);
    return tier.name === 'Gold' ? cartTotal * 0.15 : tier.name === 'Silver' ? cartTotal * 0.10 : cartTotal * 0.05;
  }
};

// Exchange rate (as of Dec 10, 2025: 1 USD ≈ 280.35 PKR)
const USD_TO_PKR_RATE = 280.35;

// Mock user loyalty data (in real app, fetch from API/localStorage)
const mockLoyaltyData = {
  totalSpent: 750, // $
  points: LoyaltyService.calculatePoints(750), // 75 points
  tier: LoyaltyService.getTier(75),
  nextTierPoints: 500,
  progress: LoyaltyService.getProgressToNextTier(75), // 15%
};

const LoyaltyPoints = () => {
  const [showRedeemModal, setShowRedeemModal] = useState(false);
  const [selectedToy, setSelectedToy] = useState(null);
  const [cartTotal, setCartTotal] = useState(89.99); // Mock cart total
  const navigate = useNavigate();

  const handleRedeem = (toy) => {
    setSelectedToy(toy);
    setShowRedeemModal(true);
  };

  const confirmRedeem = () => {
    if (selectedToy) {
      alert(`Redeemed ${selectedToy.name} for ${selectedToy.cost} points!`);
      setShowRedeemModal(false);
      setSelectedToy(null);
      // In real app: Update points via API, redirect to cart
      navigate('/cart');
    }
  };

  const loyaltyDiscount = LoyaltyService.applyDiscount(mockLoyaltyData.points, cartTotal);

  // Calculate equivalent values
  const pointsValueUSD = mockLoyaltyData.points * 10; // Since 1 point = $10
  const pointsValuePKR = Math.round(pointsValueUSD * USD_TO_PKR_RATE);

  const motivationalMessage = mockLoyaltyData.progress > 80 ? "You're almost there! One more purchase unlocks Silver perks." :
                             mockLoyaltyData.progress > 50 ? "Keep shopping – Silver tier is within reach!" :
                             "Start earning points today for amazing rewards!";

  return (
    <div className="loyalty-page">
      <div className="loyalty-container">
        {/* Header */}
        <motion.div 
          className="loyalty-header"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <button onClick={() => navigate(-1)} className="back-btn">
            <ArrowLeft size={20} /> Back
          </button>
          <h1 className="loyalty-title">
            <Star size={32} /> My Loyalty Points
          </h1>
        </motion.div>

        {/* Points Dashboard */}
        <motion.section 
          className="points-dashboard"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="points-overview">
            <div className="points-card">
              <div className="points-value">{mockLoyaltyData.points}</div>
              <p>Points Earned</p>
              <small>1 point per $10 spent</small>
              {/* Currency Conversion Display */}
              <div className="points-equivalent">
                <div className="equivalent-usd">
                  <DollarSign size={16} />
                  <span>Equivalent: ${pointsValueUSD.toLocaleString()}</span>
                </div>
                <div className="equivalent-pkr">
                  <IndianRupee size={16} />
                  <span>Equivalent: Rs. {pointsValuePKR.toLocaleString()}</span>
                </div>
              </div>
            </div>
            <div className="tier-badge">
              <Crown size={40} className={`tier-icon tier-${mockLoyaltyData.tier.name.toLowerCase()}`} />
              <h3>{mockLoyaltyData.tier.name} Tier</h3>
              <p>Perks: {mockLoyaltyData.tier.perks.join(', ')}</p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="progress-section">
            <h3>Progress to Next Tier ({mockLoyaltyData.nextTierPoints} points)</h3>
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: `${mockLoyaltyData.progress}%` }}
              ></div>
              <span className="progress-text">{mockLoyaltyData.progress}% Complete</span>
            </div>
            <p className="motivational">{motivationalMessage}</p>
          </div>

          {/* Auto-Apply Discount Info */}
          {loyaltyDiscount > 0 && (
            <motion.div 
              className="discount-info"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <CheckCircle size={24} color="#10b981" />
              <div>
                <h4>Loyalty Discount Applied</h4>
                <p>Save ${loyaltyDiscount.toFixed(2)} on your next purchase (auto-applied in cart)</p>
              </div>
              <Link to="/cart" className="cart-link">Go to Cart</Link>
            </motion.div>
          )}
        </motion.section>

        {/* Redeem Points */}
        <motion.section 
          className="redeem-section"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h2 className="section-title">Redeem Your Points</h2>
          <p className="redeem-subtitle">Choose a reward below (Available: {mockLoyaltyData.points} points)</p>
          <div className="redeem-grid">
            {LoyaltyService.redeemableToys(mockLoyaltyData.points).map((toy, index) => (
              <motion.div 
                key={toy.id}
                className="redeem-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <img src={toy.image} alt={toy.name} className="redeem-image" />
                <h3>{toy.name}</h3>
                <div className="points-cost">
                  <Award size={20} color="#f59e0b" />
                  <span>{toy.cost} points</span>
                </div>
                <button onClick={() => handleRedeem(toy)} className="redeem-btn">
                  <Gift size={20} /> Redeem
                </button>
              </motion.div>
            ))}
          </div>
          {LoyaltyService.redeemableToys(mockLoyaltyData.points).length === 0 && (
            <p className="no-redeems">Earn more points to unlock rewards!</p>
          )}
        </motion.section>
      </div>

      {/* Redeem Modal */}
      {showRedeemModal && (
        <motion.div 
          className="redeem-modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setShowRedeemModal(false)}
        >
          <motion.div 
            className="redeem-modal"
            initial={{ scale: 0.9, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 50 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2>Redeem {selectedToy?.name}?</h2>
            <p>This will cost {selectedToy?.cost} points. Confirm to apply?</p>
            <div className="modal-actions">
              <button onClick={() => setShowRedeemModal(false)} className="cancel-btn">Cancel</button>
              <button onClick={confirmRedeem} className="confirm-btn">Redeem & Add to Cart</button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

export default LoyaltyPoints;