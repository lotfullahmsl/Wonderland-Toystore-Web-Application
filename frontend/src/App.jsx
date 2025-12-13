import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import Footer from './components/Footer';
import Header from './components/Header';
import AdminDashboard from './pages/AdminDashboard';
import AIInsights from './pages/AIInsights';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Dashboard from './pages/Dashboard';
import Inventory from './pages/Inventory';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Loyalty from './pages/Loyalty';
import Orders from './pages/Orders';
import ProductDetail from './pages/ProductDetail';
import Products from './pages/Products';
import Promotions from './pages/Promotions';
import Register from './pages/Register';
import Reports from './pages/Reports';
import Suppliers from './pages/Suppliers';

function App() {
    return (
        <Router>
            <div className="app">
                <Header />
                <main>
                    <Routes>
                        <Route path="/" element={<Landing />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/register" element={<Register />} />
                        <Route path="/products" element={<Products />} />
                        <Route path="/products/:id" element={<ProductDetail />} />
                        <Route path="/cart" element={<Cart />} />
                        <Route path="/checkout" element={<Checkout />} />
                        <Route path="/dashboard" element={<Dashboard />} />
                        <Route path="/admin" element={<AdminDashboard />} />
                        <Route path="/admin/inventory" element={<Inventory />} />
                        <Route path="/admin/orders" element={<Orders />} />
                        <Route path="/admin/reports" element={<Reports />} />
                        <Route path="/promotions" element={<Promotions />} />
                        <Route path="/loyalty" element={<Loyalty />} />
                        <Route path="/admin/ai-insights" element={<AIInsights />} />
                        <Route path="/admin/suppliers" element={<Suppliers />} />
                    </Routes>
                </main>
                <Footer />
            </div>
        </Router>
    );
}

export default App;
