import { Route, BrowserRouter as Router, Routes, useLocation } from 'react-router-dom';
import Footer from './components/Footer';
import Header from './components/Header';
import About from './pages/About';
import AdminDashboard from './pages/AdminDashboard';
import AIInsights from './pages/AIInsights';
import Analytics from './pages/Analytics';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Contact from './pages/Contact';
import Dashboard from './pages/Dashboard';
import Deals from './pages/Deals';
import ForgotPassword from './pages/ForgotPassword';
import Inventory from './pages/Inventory';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Loyalty from './pages/Loyalty';
import OrderHistory from './pages/OrderHistory';
import Orders from './pages/Orders';
import ProductDetail from './pages/ProductDetail';
import Products from './pages/Products';
import Profile from './pages/Profile';
import Promotions from './pages/Promotions';
import Register from './pages/Register';
import Reports from './pages/Reports';
import Suppliers from './pages/Suppliers';

function AppContent() {
    const location = useLocation();

    // Hide header and footer on auth pages
    const authPages = ['/login', '/register', '/forgot-password'];
    const isAuthPage = authPages.includes(location.pathname);

    return (
        <div className="app">
            {!isAuthPage && <Header />}
            <main>
                <Routes>
                    <Route path="/" element={<Landing />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/forgot-password" element={<ForgotPassword />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/products" element={<Products />} />
                    <Route path="/products/:id" element={<ProductDetail />} />
                    <Route path="/cart" element={<Cart />} />
                    <Route path="/checkout" element={<Checkout />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/profile" element={<Profile />} />
                    <Route path="/orders" element={<OrderHistory />} />
                    <Route path="/deals" element={<Deals />} />
                    <Route path="/promotions" element={<Promotions />} />
                    <Route path="/loyalty" element={<Loyalty />} />
                    <Route path="/admin" element={<AdminDashboard />} />
                    <Route path="/admin/inventory" element={<Inventory />} />
                    <Route path="/admin/orders" element={<Orders />} />
                    <Route path="/admin/reports" element={<Reports />} />
                    <Route path="/admin/analytics" element={<Analytics />} />
                    <Route path="/admin/ai-insights" element={<AIInsights />} />
                    <Route path="/admin/suppliers" element={<Suppliers />} />
                </Routes>
            </main>
            {!isAuthPage && <Footer />}
        </div>
    );
}

function App() {
    return (
        <Router>
            <AppContent />
        </Router>
    );
}

export default App;
