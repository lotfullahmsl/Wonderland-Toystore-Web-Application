import { useState, useEffect } from 'react';
import { Link, useNavigate, Outlet, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Package, 
  AlertCircle, 
  XCircle, 
  Plus, 
  FileBarChart, 
  DollarSign,
  User,
  Gift // Added for Promotions nav
} from 'lucide-react';
import './Admin.css';

// Mock inventory data (updated for current context - Dec 10, 2025)
const mockInventory = {
  totalToys: 1245,
  lowStock: 23,
  outOfStock: 5,
  revenueThisMonth: 12456.78,
};

// Mock recent orders (updated with today's activity for Dec 10, 2025)
const mockOrders = [
  { id: '#ORD-001', customer: 'John Doe', date: 'Dec 10, 2025', status: 'Delivered', total: '$89.99' },
  { id: '#ORD-006', customer: 'Emily Davis', date: 'Dec 10, 2025', status: 'Pending', total: '$55.00' },
  { id: '#ORD-002', customer: 'Jane Smith', date: 'Dec 9, 2025', status: 'Shipped', total: '$45.50' },
  { id: '#ORD-003', customer: 'Mike Johnson', date: 'Dec 8, 2025', status: 'Pending', total: '$120.00' },
  { id: '#ORD-004', customer: 'Sarah Wilson', date: 'Dec 7, 2025', status: 'Cancelled', total: '$67.25' },
];

const Admin = () => {
  const [formData, setFormData] = useState({ name: '', price: '', category: '', stock: '' });
  const [errors, setErrors] = useState({});
  const [showAccountHover, setShowAccountHover] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Basic auth guard
  useEffect(() => {
    const adminToken = localStorage.getItem('adminToken');
    if (!adminToken) {
      navigate('/login');
    }
  }, [navigate]);

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleAddToy = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!formData.name) newErrors.name = 'Toy name is required';
    if (!formData.price || isNaN(formData.price) || parseFloat(formData.price) <= 0) newErrors.price = 'Valid price is required';
    if (!formData.category) newErrors.category = 'Category is required';
    if (!formData.stock || isNaN(formData.stock) || parseInt(formData.stock) < 0) newErrors.stock = 'Valid stock quantity is required';
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      alert('Toy added successfully!');
      setFormData({ name: '', price: '', category: '', stock: '' });
    }
  };

  const statusColors = {
    Delivered: 'text-success',
    Shipped: 'text-info',
    Pending: 'text-warning',
    Cancelled: 'text-error',
  };

  const isMainDashboard = location.pathname === '/admin';

  return (
    <div className="admin-dashboard">
      <div className="admin-container">
        {/* Header - FANG-inspired: Immersive top bar with logo on left, account hover (Hamza) on right */}
        <motion.header 
          className="admin-header"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="header-content">
            <div className="header-left">
              <div className="admin-title-wrapper">
                <h1 className="admin-title">
                  <Package size={28} />
                  <span>Admin Dashboard</span>
                </h1>
                <span className="role-indicator" role="status" aria-label="Admin role">
                  Managing Toyland Operations
                </span>
              </div>
            </div>
            <div className="header-right">
              <div 
                className="account-hover"
                onMouseEnter={() => setShowAccountHover(true)}
                onMouseLeave={() => setShowAccountHover(false)}
                aria-label="Account: Hamza"
              >
                <div className="account-avatar">
                  <User size={24} />
                </div>
                {showAccountHover && (
                  <motion.div 
                    className="account-dropdown"
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                  >
                    Hamza
                  </motion.div>
                )}
              </div>
            </div>
          </div>
        </motion.header>

        {/* Main Dashboard Content */}
        {isMainDashboard && (
          <>
            {/* Overview Cards */}
            <section className="overview-section">
              <motion.h2 
                className="section-title"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                Inventory Overview
              </motion.h2>
              <div className="overview-grid">
                <motion.div 
                  className="overview-card total-toys"
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.1 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <Package size={48} />
                  <h3>Total Toys</h3>
                  <p className="metric">{mockInventory.totalToys}</p>
                </motion.div>
                <motion.div 
                  className="overview-card low-stock"
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.2 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <AlertCircle size={48} />
                  <h3>Low Stock</h3>
                  <p className="metric">{mockInventory.lowStock}</p>
                </motion.div>
                <motion.div 
                  className="overview-card out-stock"
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.3 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <XCircle size={48} />
                  <h3>Out of Stock</h3>
                  <p className="metric">{mockInventory.outOfStock}</p>
                </motion.div>
                <motion.div 
                  className="overview-card revenue"
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.4 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <DollarSign size={48} />
                  <h3>Monthly Revenue</h3>
                  <p className="metric">${mockInventory.revenueThisMonth.toLocaleString()}</p>
                </motion.div>
              </div>
            </section>

            {/* Recent Orders - Responsive: Table on desktop, cards on mobile */}
            <section className="orders-section">
              <motion.h2 
                className="section-title"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                Recent Orders
              </motion.h2>
              <div className="table-container">
                <div className="orders-wrapper">
                  <table className="orders-table">
                    <thead className="orders-thead">
                      <tr>
                        <th>Order ID</th>
                        <th>Customer</th>
                        <th>Date</th>
                        <th>Status</th>
                        <th>Total</th>
                      </tr>
                    </thead>
                    <tbody className="orders-tbody">
                      {mockOrders.map((order, index) => (
                        <motion.tr 
                          key={order.id}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: index * 0.05 }}
                          className="order-row"
                        >
                          <td>{order.id}</td>
                          <td>{order.customer}</td>
                          <td>{order.date}</td>
                          <td><span className={`status-badge ${statusColors[order.status]}`}>{order.status}</span></td>
                          <td>{order.total}</td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                  {/* Mobile Cards Fallback */}
                  <div className="mobile-orders-cards">
                    {mockOrders.map((order, index) => (
                      <motion.div 
                        key={order.id}
                        className="order-card"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.05 }}
                      >
                        <div className="order-card-header">
                          <span className="order-id">{order.id}</span>
                          <span className={`status-badge ${statusColors[order.status]}`}>{order.status}</span>
                        </div>
                        <div className="order-card-body">
                          <p><strong>Customer:</strong> {order.customer}</p>
                          <p><strong>Date:</strong> {order.date}</p>
                          <p className="order-total"><strong>Total:</strong> {order.total}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Quick Add Toy Form */}
            <section className="add-toy-section">
              <motion.h2 
                className="section-title"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                Quick Add Toy
              </motion.h2>
              <form onSubmit={handleAddToy} className="add-form">
                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="name">Toy Name</label>
                    <input 
                      type="text" 
                      id="name" 
                      name="name" 
                      value={formData.name} 
                      onChange={handleFormChange} 
                      placeholder="e.g., Magic Unicorn Plush"
                      className={errors.name ? 'error' : ''}
                      aria-invalid={errors.name ? 'true' : 'false'}
                    />
                    {errors.name && <span className="error-msg" role="alert">{errors.name}</span>}
                  </div>
                  <div className="form-group">
                    <label htmlFor="price">Price ($)</label>
                    <input 
                      type="number" 
                      id="price" 
                      name="price" 
                      value={formData.price} 
                      onChange={handleFormChange} 
                      placeholder="19.99"
                      min="0"
                      step="0.01"
                      className={errors.price ? 'error' : ''}
                      aria-invalid={errors.price ? 'true' : 'false'}
                    />
                    {errors.price && <span className="error-msg" role="alert">{errors.price}</span>}
                  </div>
                  <div className="form-group">
                    <label htmlFor="category">Category</label>
                    <select 
                      id="category" 
                      name="category" 
                      value={formData.category} 
                      onChange={handleFormChange} 
                      className={errors.category ? 'error' : ''}
                      aria-invalid={errors.category ? 'true' : 'false'}
                    >
                      <option value="">Select Category</option>
                      <option value="girls">Girls Toys</option>
                      <option value="boys">Boys Toys</option>
                      <option value="toddlers">Toddlers</option>
                      <option value="best-sellers">Best Sellers</option>
                    </select>
                    {errors.category && <span className="error-msg" role="alert">{errors.category}</span>}
                  </div>
                  <div className="form-group">
                    <label htmlFor="stock">Stock Quantity</label>
                    <input 
                      type="number" 
                      id="stock" 
                      name="stock" 
                      value={formData.stock} 
                      onChange={handleFormChange} 
                      placeholder="50"
                      min="0"
                      className={errors.stock ? 'error' : ''}
                      aria-invalid={errors.stock ? 'true' : 'false'}
                    />
                    {errors.stock && <span className="error-msg" role="alert">{errors.stock}</span>}
                  </div>
                </div>
                <button type="submit" className="add-btn" disabled={Object.keys(errors).length > 0}>
                  <Plus size={20} /> Add Toy
                </button>
              </form>
            </section>

            {/* Navigation to Reports */}
            <section className="navigation-section">
              <motion.h2 
                className="section-title"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                Quick Navigation
              </motion.h2>
              <div className="nav-grid">
                <Link to="/admin/reports" className="nav-card reports">
                  <FileBarChart size={48} />
                  <h3>Reports</h3>
                  <p>View sales & inventory reports</p>
                </Link>
                <Link to="/admin/inventory" className="nav-card inventory">
                  <Package size={48} />
                  <h3>Full Inventory</h3>
                  <p>Manage all products</p>
                </Link>
                <Link to="/admin/users" className="nav-card users">
                  <User size={48} />
                  <h3>User Management</h3>
                  <p>View & edit users</p>
                </Link>
                <Link to="/admin/promotions" className="nav-card promotions">
                  <Gift size={48} />
                  <h3>Promotions</h3>
                  <p>Manage promo codes</p>
                </Link>
              </div>
            </section>
          </>
        )}

        <Outlet />
      </div>
    </div>
  );
};

export default Admin;