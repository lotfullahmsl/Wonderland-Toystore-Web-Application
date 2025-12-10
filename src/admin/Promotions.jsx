// src/Admin/Promotions.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Percent, 
  Calendar, 
  Tag, 
  ShoppingCart, 
  Edit3, 
  Plus, 
  Users, 
  TrendingUp 
} from 'lucide-react';
import './Promotions.css'; // Create this CSS file

// Mock promo codes data
const mockPromoCodes = [
  { id: 1, code: 'TOY20', discount: 20, type: 'percentage', category: 'electronics', expiry: '2025-12-15', used: 45, maxUses: 100 },
  { id: 2, code: 'SAVE10', discount: 10, type: 'fixed', category: 'toys', expiry: '2025-12-20', used: 23, maxUses: 50 },
  { id: 3, code: 'HOLIDAY', discount: 15, type: 'percentage', category: 'all', expiry: '2025-12-31', used: 78, maxUses: 200 },
];

// Mock cart total for preview (in real app, from context/store)
const mockCartTotal = 50.00;

const Promotions = () => {
  const [activeTab, setActiveTab] = useState('view'); // 'view' for carousel/apply, 'admin' for create/edit
  const [applyCode, setApplyCode] = useState('');
  const [savingsPreview, setSavingsPreview] = useState(0);
  const [formData, setFormData] = useState({ code: '', discount: '', type: 'percentage', category: 'all', expiry: '', maxUses: '' });
  const [editId, setEditId] = useState(null); // For edit mode
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  // Real-time validation for apply code
  const handleApplyChange = (e) => {
    const code = e.target.value.toUpperCase();
    setApplyCode(code);
    const promo = mockPromoCodes.find(p => p.code === code);
    if (promo && promo.used < promo.maxUses && new Date(promo.expiry) > new Date()) {
      const savings = promo.type === 'percentage' 
        ? (mockCartTotal * (promo.discount / 100)).toFixed(2)
        : Math.min(mockCartTotal, promo.discount).toFixed(2);
      setSavingsPreview(savings);
    } else {
      setSavingsPreview(0);
    }
  };

  // Apply code handler
  const handleApplyPromo = () => {
    if (savingsPreview > 0) {
      alert(`Promo ${applyCode} applied! Savings: $${savingsPreview}`);
      navigate('/cart'); // Redirect to cart
    } else {
      alert('Invalid or expired code');
    }
  };

  // Form validation
  const validateForm = () => {
    const newErrors = {};
    if (!formData.code) newErrors.code = 'Code is required';
    if (!formData.discount || isNaN(formData.discount) || parseFloat(formData.discount) <= 0) newErrors.discount = 'Valid discount required';
    if (!formData.expiry || new Date(formData.expiry) < new Date()) newErrors.expiry = 'Valid future expiry required';
    if (!formData.maxUses || isNaN(formData.maxUses) || parseInt(formData.maxUses) <= 0) newErrors.maxUses = 'Valid max uses required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Create/Edit promo
  const handleSubmitPromo = (e) => {
    e.preventDefault();
    if (validateForm()) {
      if (editId) {
        alert(`Updated promo ${formData.code}`);
      } else {
        alert(`Created promo ${formData.code}`);
      }
      setFormData({ code: '', discount: '', type: 'percentage', category: 'all', expiry: '', maxUses: '' });
      setEditId(null);
    }
  };

  // Edit promo
  const handleEdit = (promo) => {
    setFormData({ ...promo, expiry: promo.expiry.split('T')[0] }); // Format date
    setEditId(promo.id);
    setActiveTab('admin');
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this promo?')) {
      alert(`Deleted promo ID ${id}`);
    }
  };

  return (
    <div className="promotions-page">
      <div className="promotions-container">
        {/* Tabs */}
        <div className="tab-header">
          <button 
            className={activeTab === 'view' ? 'tab-active' : 'tab'}
            onClick={() => setActiveTab('view')}
          >
            <Percent size={20} /> View & Apply
          </button>
          <button 
            className={activeTab === 'admin' ? 'tab-active' : 'tab'}
            onClick={() => setActiveTab('admin')}
          >
            <Edit3 size={20} /> Manage Promos
          </button>
        </div>

        {activeTab === 'view' ? (
          <>
            {/* Carousel of Active Codes */}
            <section className="carousel-section">
              <h2 className="section-title">Active Promotions</h2>
              <div className="promo-carousel">
                {mockPromoCodes
                  .filter(promo => promo.used < promo.maxUses && new Date(promo.expiry) > new Date())
                  .map((promo, index) => (
                    <motion.div 
                      key={promo.id} 
                      className="promo-slide"
                      initial={{ opacity: 0, x: 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.05 }}
                    >
                      <div className="promo-card">
                        <h3>{promo.code}</h3>
                        <p>{promo.discount}% off {promo.category}</p>
                        <p>Expires: {promo.expiry}</p>
                        <div className="usage-badge">
                          <Users size={16} /> Used {promo.used}/{promo.maxUses}
                        </div>
                      </div>
                    </motion.div>
                  ))}
              </div>

              {/* Apply Code Input */}
              <div className="apply-section">
                <h3>Apply a Promo Code</h3>
                <div className="apply-input-wrapper">
                  <input 
                    type="text" 
                    value={applyCode} 
                    onChange={handleApplyChange} 
                    placeholder="Enter code (e.g., TOY20)"
                    className={savingsPreview === 0 && applyCode ? 'error' : ''}
                  />
                  {savingsPreview > 0 ? (
                    <div className="savings-preview">
                      <TrendingUp size={20} color="green" />
                      <span>Savings: ${savingsPreview}</span>
                    </div>
                  ) : applyCode ? (
                    <div className="savings-preview error">
                      Invalid or expired code
                    </div>
                  ) : null}
                </div>
                <button 
                  onClick={handleApplyPromo} 
                  disabled={!savingsPreview}
                  className="apply-now-btn"
                >
                  <ShoppingCart size={20} /> Apply Now & Go to Cart
                </button>
              </div>
            </section>
          </>
        ) : (
          <>
            {/* Admin Manage Promos */}
            <section className="manage-section">
              <h2 className="section-title">Manage Promotions</h2>
              <form onSubmit={handleSubmitPromo} className="promo-form">
                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="code">Code</label>
                    <input 
                      type="text" 
                      id="code" 
                      value={formData.code} 
                      onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                      placeholder="e.g., TOY20"
                      className={errors.code ? 'error' : ''}
                    />
                    {errors.code && <span className="error-msg">{errors.code}</span>}
                  </div>
                  <div className="form-group">
                    <label htmlFor="discount">Discount</label>
                    <input 
                      type="number" 
                      id="discount" 
                      value={formData.discount} 
                      onChange={(e) => setFormData({ ...formData, discount: e.target.value })}
                      placeholder="20"
                      min="0"
                      className={errors.discount ? 'error' : ''}
                    />
                    {errors.discount && <span className="error-msg">{errors.discount}</span>}
                  </div>
                  <div className="form-group">
                    <label htmlFor="type">Type</label>
                    <select 
                      id="type" 
                      value={formData.type} 
                      onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    >
                      <option value="percentage">Percentage (%)</option>
                      <option value="fixed">Fixed ($)</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="category">Category</label>
                    <select 
                      id="category" 
                      value={formData.category} 
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    >
                      <option value="all">All</option>
                      <option value="electronics">Electronics</option>
                      <option value="toys">Toys</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="expiry">Expiry Date</label>
                    <input 
                      type="date" 
                      id="expiry" 
                      value={formData.expiry} 
                      onChange={(e) => setFormData({ ...formData, expiry: e.target.value })}
                      className={errors.expiry ? 'error' : ''}
                    />
                    {errors.expiry && <span className="error-msg">{errors.expiry}</span>}
                  </div>
                  <div className="form-group">
                    <label htmlFor="maxUses">Max Uses</label>
                    <input 
                      type="number" 
                      id="maxUses" 
                      value={formData.maxUses} 
                      onChange={(e) => setFormData({ ...formData, maxUses: e.target.value })}
                      placeholder="100"
                      min="1"
                      className={errors.maxUses ? 'error' : ''}
                    />
                    {errors.maxUses && <span className="error-msg">{errors.maxUses}</span>}
                  </div>
                </div>
                <button type="submit" className="submit-promo-btn" disabled={Object.keys(errors).length > 0}>
                  <Plus size={20} /> {editId ? 'Update' : 'Create'} Promo
                </button>
              </form>

              {/* Promo List */}
              <div className="promo-list">
                <h3>Active Promos</h3>
                <div className="list-grid">
                  {mockPromoCodes.map(promo => (
                    <motion.div 
                      key={promo.id} 
                      className="promo-item"
                      whileHover={{ scale: 1.02 }}
                    >
                      <div className="promo-details">
                        <strong>{promo.code}</strong> - {promo.discount}% off {promo.category}
                        <p>Expires: {promo.expiry} | <Tag size={16} /> Used {promo.used}/{promo.maxUses}</p>
                      </div>
                      <div className="promo-actions">
                        <button onClick={() => handleEdit(promo)} className="edit-btn">
                          <Edit3 size={16} />
                        </button>
                        <button onClick={() => handleDelete(promo.id)} className="delete-btn">
                          Delete
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}
      </div>
    </div>
  );
};

export default Promotions;