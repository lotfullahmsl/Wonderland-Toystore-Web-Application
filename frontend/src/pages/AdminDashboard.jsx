import { AlertTriangle, BarChart3, DollarSign, Package, ShoppingCart, TrendingUp } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AdminDashboard = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { user, isAuthenticated, authLoading } = useAuth();

    // Check if user is admin
    useEffect(() => {
        if (!authLoading) {
            if (!isAuthenticated) {
                // Not logged in, redirect to login
                navigate('/login', { state: { from: location.pathname } });
            } else if (user?.role !== 'admin') {
                // Logged in but not admin, show access denied
                // Will be handled in the render
            }
        }
    }, [isAuthenticated, user, authLoading, navigate, location]);
    const [stats, setStats] = useState({
        totalToys: 245,
        totalOrders: 1834,
        totalRevenue: 45678.90,
        lowStockItems: 12,
        totalCustomers: 892,
        pendingOrders: 23
    });

    const [recentOrders, setRecentOrders] = useState([
        { id: 'ORD-1234', customer: 'John Doe', total: 299.99, status: 'pending', date: '2025-12-13' },
        { id: 'ORD-1233', customer: 'Jane Smith', total: 149.50, status: 'shipped', date: '2025-12-13' },
        { id: 'ORD-1232', customer: 'Bob Wilson', total: 599.00, status: 'delivered', date: '2025-12-12' },
        { id: 'ORD-1231', customer: 'Alice Brown', total: 89.99, status: 'pending', date: '2025-12-12' },
        { id: 'ORD-1230', customer: 'Charlie Davis', total: 449.99, status: 'shipped', date: '2025-12-11' }
    ]);

    const [lowStockItems, setLowStockItems] = useState([
        { id: 1, name: 'LEGO Star Wars Set', stock: 5, category: 'Building Toys' },
        { id: 2, name: 'Barbie Dreamhouse', stock: 3, category: 'Dolls' },
        { id: 3, name: 'Hot Wheels Track Set', stock: 7, category: 'Vehicles' },
        { id: 4, name: 'Nerf Elite Blaster', stock: 4, category: 'Action Toys' }
    ]);

    const [topSellingToys, setTopSellingToys] = useState([
        { name: 'LEGO City Police Station', sales: 156, revenue: 7800 },
        { name: 'Barbie Fashion Doll', sales: 143, revenue: 4290 },
        { name: 'Hot Wheels 20-Pack', sales: 128, revenue: 2560 }
    ]);

    const getStatusColor = (status) => {
        switch (status) {
            case 'delivered': return '#4CAF50';
            case 'shipped': return '#2196F3';
            case 'pending': return '#FF9800';
            default: return '#666';
        }
    };


    // Show loading state
    if (authLoading) {
        return (
            <div style={{ fontFamily: 'Fredoka, sans-serif', minHeight: '100vh', background: '#FFF5F5', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '48px', marginBottom: '20px' }}>⏳</div>
                    <p style={{ fontSize: '18px', color: '#666' }}>Loading...</p>
                </div>
            </div>
        );
    }

    // Show access denied if not admin
    if (!isAuthenticated || user?.role !== 'admin') {
        return (
            <div style={{ fontFamily: 'Fredoka, sans-serif', minHeight: '100vh', background: '#FFF5F5', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
                <div style={{
                    background: 'white',
                    padding: '60px 40px',
                    borderRadius: '25px',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                    textAlign: 'center',
                    maxWidth: '500px'
                }}>
                    <div style={{
                        width: '100px',
                        height: '100px',
                        background: 'linear-gradient(135deg, #E53E3E, #FF6B47)',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 30px'
                    }}>
                        <Lock size={50} color="white" />
                    </div>
                    <h1 style={{ fontSize: '32px', fontWeight: 'bold', color: '#E53E3E', marginBottom: '15px' }}>
                        Access Denied
                    </h1>
                    <p style={{ fontSize: '18px', color: '#666', marginBottom: '30px', lineHeight: '1.6' }}>
                        You need administrator credentials to access this page. Please contact your system administrator if you believe this is an error.
                    </p>
                    <button
                        onClick={() => navigate('/')}
                        style={{
                            padding: '15px 40px',
                            background: 'linear-gradient(135deg, #E53E3E, #FF6B47)',
                            color: 'white',
                            border: 'none',
                            borderRadius: '50px',
                            fontSize: '16px',
                            fontWeight: 'bold',
                            cursor: 'pointer',
                            transition: 'all 0.3s',
                            boxShadow: '0 5px 15px rgba(229, 62, 62, 0.3)'
                        }}
                        onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
                        onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}>
                        Go to Home
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div style={{ fontFamily: 'Fredoka, sans-serif', minHeight: '100vh', background: '#FFF5F5', padding: '40px 20px' }}>
            <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
                {/* Header */}
                <div style={{ marginBottom: '40px' }}>
                    <h1 style={{ fontSize: '36px', fontWeight: 'bold', color: '#E53E3E', marginBottom: '10px' }}>
                        Admin Dashboard
                    </h1>
                    <p style={{ fontSize: '16px', color: '#666' }}>
                        Welcome back, {user?.name || 'Admin'}! Here's what's happening with your store today.
                    </p>
                </div>

                {/* Stats Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '40px' }}>
                    {/* Total Toys */}
                    <div style={{
                        background: 'linear-gradient(135deg, #E53E3E, #FF6B47)',
                        padding: '30px',
                        borderRadius: '20px',
                        color: 'white',
                        boxShadow: '0 8px 20px rgba(229, 62, 62, 0.3)',
                        transition: 'transform 0.3s'
                    }}
                        onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                        onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '15px' }}>
                            <Package size={32} />
                            <span style={{ fontSize: '14px', opacity: 0.9 }}>Total Inventory</span>
                        </div>
                        <div style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '5px' }}>{stats.totalToys}</div>
                        <div style={{ fontSize: '14px', opacity: 0.9 }}>Toys in stock</div>
                    </div>

                    {/* Total Orders */}
                    <div style={{
                        background: 'linear-gradient(135deg, #3182CE, #63B3ED)',
                        padding: '30px',
                        borderRadius: '20px',
                        color: 'white',
                        boxShadow: '0 8px 20px rgba(49, 130, 206, 0.3)',
                        transition: 'transform 0.3s'
                    }}
                        onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                        onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '15px' }}>
                            <ShoppingCart size={32} />
                            <span style={{ fontSize: '14px', opacity: 0.9 }}>Total Orders</span>
                        </div>
                        <div style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '5px' }}>{stats.totalOrders}</div>
                        <div style={{ fontSize: '14px', opacity: 0.9 }}>{stats.pendingOrders} pending</div>
                    </div>


                    {/* Total Revenue */}
                    <div style={{
                        background: 'linear-gradient(135deg, #38A169, #68D391)',
                        padding: '30px',
                        borderRadius: '20px',
                        color: 'white',
                        boxShadow: '0 8px 20px rgba(56, 161, 105, 0.3)',
                        transition: 'transform 0.3s'
                    }}
                        onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                        onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '15px' }}>
                            <DollarSign size={32} />
                            <span style={{ fontSize: '14px', opacity: 0.9 }}>Total Revenue</span>
                        </div>
                        <div style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '5px' }}>${stats.totalRevenue.toLocaleString()}</div>
                        <div style={{ fontSize: '14px', opacity: 0.9 }}>All time sales</div>
                    </div>

                    {/* Low Stock Alert */}
                    <div style={{
                        background: 'linear-gradient(135deg, #DD6B20, #F6AD55)',
                        padding: '30px',
                        borderRadius: '20px',
                        color: 'white',
                        boxShadow: '0 8px 20px rgba(221, 107, 32, 0.3)',
                        transition: 'transform 0.3s',
                        cursor: 'pointer'
                    }}
                        onClick={() => navigate('/admin/inventory')}
                        onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                        onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '15px' }}>
                            <AlertTriangle size={32} />
                            <span style={{ fontSize: '14px', opacity: 0.9 }}>Low Stock Alert</span>
                        </div>
                        <div style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '5px' }}>{stats.lowStockItems}</div>
                        <div style={{ fontSize: '14px', opacity: 0.9 }}>Items need restock</div>
                    </div>
                </div>

                {/* Main Content Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))', gap: '30px', marginBottom: '40px' }}>
                    {/* Recent Orders */}
                    <div style={{
                        background: 'white',
                        padding: '30px',
                        borderRadius: '20px',
                        boxShadow: '0 5px 20px rgba(0,0,0,0.1)'
                    }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
                            <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#333' }}>Recent Orders</h2>
                            <button
                                onClick={() => navigate('/admin/orders')}
                                style={{
                                    padding: '8px 16px',
                                    background: '#E53E3E',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '10px',
                                    fontSize: '14px',
                                    fontWeight: 'bold',
                                    cursor: 'pointer',
                                    transition: 'all 0.3s'
                                }}
                                onMouseEnter={(e) => e.target.style.background = '#C53030'}
                                onMouseLeave={(e) => e.target.style.background = '#E53E3E'}>
                                View All
                            </button>
                        </div>


                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {recentOrders.map((order) => (
                                <div key={order.id} style={{
                                    padding: '15px',
                                    background: '#FFF9F0',
                                    borderRadius: '12px',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    transition: 'all 0.3s',
                                    cursor: 'pointer'
                                }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.background = '#FFE8CC';
                                        e.currentTarget.style.transform = 'translateX(5px)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.background = '#FFF9F0';
                                        e.currentTarget.style.transform = 'translateX(0)';
                                    }}>
                                    <div>
                                        <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#333', marginBottom: '4px' }}>
                                            {order.id}
                                        </div>
                                        <div style={{ fontSize: '14px', color: '#666' }}>
                                            {order.customer} • {order.date}
                                        </div>
                                    </div>
                                    <div style={{ textAlign: 'right' }}>
                                        <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#E53E3E', marginBottom: '4px' }}>
                                            ${order.total.toFixed(2)}
                                        </div>
                                        <span style={{
                                            padding: '4px 10px',
                                            fontSize: '12px',
                                            fontWeight: 'bold',
                                            color: 'white',
                                            background: getStatusColor(order.status),
                                            borderRadius: '20px'
                                        }}>
                                            {order.status}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Low Stock Items */}
                    <div style={{
                        background: 'white',
                        padding: '30px',
                        borderRadius: '20px',
                        boxShadow: '0 5px 20px rgba(0,0,0,0.1)'
                    }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
                            <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#333' }}>Low Stock Alert</h2>
                            <button
                                onClick={() => navigate('/admin/inventory')}
                                style={{
                                    padding: '8px 16px',
                                    background: '#DD6B20',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '10px',
                                    fontSize: '14px',
                                    fontWeight: 'bold',
                                    cursor: 'pointer',
                                    transition: 'all 0.3s'
                                }}
                                onMouseEnter={(e) => e.target.style.background = '#C05621'}
                                onMouseLeave={(e) => e.target.style.background = '#DD6B20'}>
                                Manage Stock
                            </button>
                        </div>


                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {lowStockItems.map((item) => (
                                <div key={item.id} style={{
                                    padding: '15px',
                                    background: '#FFF5F5',
                                    borderRadius: '12px',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    border: '2px solid #FFE5E5',
                                    transition: 'all 0.3s'
                                }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.borderColor = '#E53E3E';
                                        e.currentTarget.style.transform = 'translateX(5px)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.borderColor = '#FFE5E5';
                                        e.currentTarget.style.transform = 'translateX(0)';
                                    }}>
                                    <div>
                                        <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#333', marginBottom: '4px' }}>
                                            {item.name}
                                        </div>
                                        <div style={{ fontSize: '14px', color: '#666' }}>
                                            {item.category}
                                        </div>
                                    </div>
                                    <div style={{
                                        padding: '8px 16px',
                                        background: item.stock < 5 ? '#E53E3E' : '#DD6B20',
                                        color: 'white',
                                        borderRadius: '10px',
                                        fontSize: '16px',
                                        fontWeight: 'bold'
                                    }}>
                                        {item.stock} left
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Top Selling Toys & Quick Actions */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '30px' }}>
                    {/* Top Selling Toys */}
                    <div style={{
                        background: 'white',
                        padding: '30px',
                        borderRadius: '20px',
                        boxShadow: '0 5px 20px rgba(0,0,0,0.1)'
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '25px' }}>
                            <TrendingUp size={28} color="#E53E3E" />
                            <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#333' }}>Top Selling Toys</h2>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                            {topSellingToys.map((toy, index) => (
                                <div key={index} style={{
                                    padding: '15px',
                                    background: '#FFF9F0',
                                    borderRadius: '12px',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center'
                                }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                        <div style={{
                                            width: '40px',
                                            height: '40px',
                                            background: 'linear-gradient(135deg, #E53E3E, #FF6B47)',
                                            borderRadius: '10px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            color: 'white',
                                            fontSize: '20px',
                                            fontWeight: 'bold'
                                        }}>
                                            {index + 1}
                                        </div>
                                        <div>
                                            <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#333' }}>{toy.name}</div>
                                            <div style={{ fontSize: '14px', color: '#666' }}>{toy.sales} sales</div>
                                        </div>
                                    </div>
                                    <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#38A169' }}>
                                        ${toy.revenue.toLocaleString()}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>


                    {/* Quick Actions */}
                    <div style={{
                        background: 'white',
                        padding: '30px',
                        borderRadius: '20px',
                        boxShadow: '0 5px 20px rgba(0,0,0,0.1)'
                    }}>
                        <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#333', marginBottom: '25px' }}>
                            Quick Actions
                        </h2>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '15px' }}>
                            <button
                                onClick={() => navigate('/admin/inventory')}
                                style={{
                                    padding: '20px',
                                    background: 'linear-gradient(135deg, #E53E3E, #FF6B47)',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '15px',
                                    fontSize: '16px',
                                    fontWeight: 'bold',
                                    cursor: 'pointer',
                                    transition: 'all 0.3s',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    gap: '10px',
                                    boxShadow: '0 5px 15px rgba(229, 62, 62, 0.3)'
                                }}
                                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-3px)'}
                                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                                <Package size={32} />
                                Manage Inventory
                            </button>

                            <button
                                onClick={() => navigate('/admin/orders')}
                                style={{
                                    padding: '20px',
                                    background: 'linear-gradient(135deg, #3182CE, #63B3ED)',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '15px',
                                    fontSize: '16px',
                                    fontWeight: 'bold',
                                    cursor: 'pointer',
                                    transition: 'all 0.3s',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    gap: '10px',
                                    boxShadow: '0 5px 15px rgba(49, 130, 206, 0.3)'
                                }}
                                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-3px)'}
                                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                                <ShoppingCart size={32} />
                                View Orders
                            </button>

                            <button
                                onClick={() => navigate('/admin/reports')}
                                style={{
                                    padding: '20px',
                                    background: 'linear-gradient(135deg, #805AD5, #B794F6)',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '15px',
                                    fontSize: '16px',
                                    fontWeight: 'bold',
                                    cursor: 'pointer',
                                    transition: 'all 0.3s',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    gap: '10px',
                                    boxShadow: '0 5px 15px rgba(128, 90, 213, 0.3)'
                                }}
                                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-3px)'}
                                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                                <BarChart3 size={32} />
                                View Reports
                            </button>

                            <button
                                onClick={() => navigate('/admin/ai-insights')}
                                style={{
                                    padding: '20px',
                                    background: 'linear-gradient(135deg, #38A169, #68D391)',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '15px',
                                    fontSize: '16px',
                                    fontWeight: 'bold',
                                    cursor: 'pointer',
                                    transition: 'all 0.3s',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    gap: '10px',
                                    boxShadow: '0 5px 15px rgba(56, 161, 105, 0.3)'
                                }}
                                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-3px)'}
                                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                                <TrendingUp size={32} />
                                AI Insights
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
