import { Routes, Route } from 'react-router-dom';
import Landing from '../pages/Landing.jsx';
import Login from '../pages/Login.jsx';
import Register from '../pages/Register.jsx';
import CustomerDashboard from '../pages/CustomerDashboard.jsx';
import ProductCatalog from '../pages/ProductCatalog.jsx';
import ProductDetail from '../pages/ProductDetail.jsx';
import Cart from '../pages/Cart.jsx';
import LoyaltyPoints from '../pages/LoyaltyPoints.jsx';
import Admin from '../admin/Admin.jsx'; // New import for Admin
import Promotions from '../admin/Promotions.jsx';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<CustomerDashboard />} /> {/* Auth check handled in component */}
      <Route path="/products" element={<ProductCatalog />} />
      <Route path="/product/:id" element={<ProductDetail />} />
      <Route path="/cart" element={<Cart />} /> {/* Auth check handled in component */}
        <Route path="/loyalty-points" element={<LoyaltyPoints />} /> {/* Auth check handled in component */}
      <Route path="/admin" element={<Admin />} /> {/* New route for Admin Dashboard */}
        <Route path="/admin/promotions" element={<Promotions />} /> {/* New route for Promotions Management */}
      <Route path="/forgot-password" element={<div style={{ padding: '2rem', textAlign: 'center' }}>Forgot Password - Reset your password here (placeholder).</div>} />
      <Route path="*" element={<Landing />} />
    </Routes>
  );
};

export default AppRoutes;