import { BarChart3, DollarSign, Lock, Package, ShoppingCart, TrendingUp, Users } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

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
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({
        totalToys: 0,
        totalOrders: 0,
        totalRevenue: 0,
        lowStockItems: 0,
        totalCustomers: 0,
        pendingOrders: 0,
        todaySales: 0,
        weekRevenue: 0,
        monthRevenue: 0
    });

    const [recentOrders, setRecentOrders] = useState([]);
    const [lowStockItems, setLowStockItems] = useState([]);
    const [topSellingToys, setTopSellingToys] = useState([]);

    // Fetch dashboard data
    useEffect(() => {
        if (isAuthenticated && user?.role === 'admin') {
            fetchDashboardData();
        }
    }, [isAuthenticated, user]);

    const fetchDashboardData = async () => {
        setLoading(true);
        try {
            // Fetch all dashboard data in parallel
            const [statsRes, ordersRes, lowStockRes, topProductsRes] = await Promise.all([
                api.get('/analytics/dashboard'),
                api.get('/analytics/recent-orders?limit=5'),
                api.get('/analytics/low-stock'),
                api.get('/analytics/top-products?limit=5')
            ]);

            // Update stats
            if (statsRes.data.success) {
                const data = statsRes.data.data;
                setStats({
                    totalToys: data.total_products,
                    totalOrders: data.total_orders,
                    totalRevenue: data.total_revenue,
                    lowStockItems: data.low_stock,
                    totalCustomers: data.total_customers,
                    pendingOrders: data.pending_orders,
                    todaySales: data.today_sales,
                    weekRevenue: data.week_revenue,
                    monthRevenue: data.month_revenue
                });
            }

            // Update recent orders
            if (ordersRes.data.success) {
                setRecentOrders(ordersRes.data.data);
            }

            // Update low stock items
            if (lowStockRes.data.success) {
                setLowStockItems(lowStockRes.data.data);
            }

            // Update top selling toys
            if (topProductsRes.data.success) {
                setTopSellingToys(topProductsRes.data.data);
            }
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
        } finally {
            setLoading(false);
        }
    };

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
                        boxShadow: '0 10px 30px rgba(229, 62, 62, 0.3)',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        position: 'relative',
                        overflow: 'hidden'
                    }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-5px)';
                            e.currentTarget.style.boxShadow = '0 15px 40px rgba(229, 62, 62, 0.4)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = '0 10px 30px rgba(229, 62, 62, 0.3)';
                        }}
                        onClick={() => navigate('/admin/inventory')}
                        title="Click to view inventory">
                        <div style={{ position: 'absolute', top: '-20px', right: '-20px', width: '100px', height: '100px', background: 'rgba(255,255,255,0.1)', borderRadius: '50%' }}></div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px', position: 'relative', zIndex: 1 }}>
                            <div>
                                <p style={{ fontSize: '14px', opacity: 0.9, marginBottom: '5px' }}>Total Inventory</p>
                                <h2 style={{ fontSize: '32px', fontWeight: 'bold' }}>{stats.totalToys}</h2>
                            </div>
                            <Package size={40} style={{ opacity: 0.8 }} />
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '14px', position: 'relative', zIndex: 1 }}>
                            <TrendingUp size={16} />
                            <span>Toys in stock</span>
                        </div>
                        <div style={{ marginTop: '15px', paddingTop: '15px', borderTop: '1px solid rgba(255,255,255,0.3)', fontSize: '12px', opacity: 0.9 }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                                <span>Low Stock:</span>
                                <span style={{ fontWeight: 'bold', color: '#FFF3CD' }}>{stats.lowStockItems} items</span>
                            </div>
                        </div>
                    </div>

                    {/* Total Orders */}
                    <div style={{
                        background: 'linear-gradient(135deg, #38A169, #48BB78)',
                        padding: '30px',
                        borderRadius: '20px',
                        color: 'white',
                        boxShadow: '0 10px 30px rgba(56, 161, 105, 0.3)',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        position: 'relative',
                        overflow: 'hidden'
                    }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-5px)';
                            e.currentTarget.style.boxShadow = '0 15px 40px rgba(56, 161, 105, 0.4)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = '0 10px 30px rgba(56, 161, 105, 0.3)';
                        }}
                        onClick={() => navigate('/admin/orders')}
                        title="Click to view orders">
                        <div style={{ position: 'absolute', top: '-20px', right: '-20px', width: '100px', height: '100px', background: 'rgba(255,255,255,0.1)', borderRadius: '50%' }}></div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px', position: 'relative', zIndex: 1 }}>
                            <div>
                                <p style={{ fontSize: '14px', opacity: 0.9, marginBottom: '5px' }}>Total Orders</p>
                                <h2 style={{ fontSize: '32px', fontWeight: 'bold' }}>{stats.totalOrders}</h2>
                            </div>
                            <ShoppingCart size={40} style={{ opacity: 0.8 }} />
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '14px', position: 'relative', zIndex: 1 }}>
                            <TrendingUp size={16} />
                            <span>Completed orders</span>
                        </div>
                        <div style={{ marginTop: '15px', paddingTop: '15px', borderTop: '1px solid rgba(255,255,255,0.3)', fontSize: '12px', opacity: 0.9 }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span>Pending:</span>
                                <span style={{ fontWeight: 'bold' }}>{stats.pendingOrders} orders</span>
                            </div>
                        </div>
                    </div>

                    {/* Total Revenue */}
                    <div style={{
                        background: 'linear-gradient(135deg, #3182CE, #4299E1)',
                        padding: '30px',
                        borderRadius: '20px',
                        color: 'white',
                        boxShadow: '0 10px 30px rgba(49, 130, 206, 0.3)',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        position: 'relative',
                        overflow: 'hidden'
                    }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-5px)';
                            e.currentTarget.style.boxShadow = '0 15px 40px rgba(49, 130, 206, 0.4)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = '0 10px 30px rgba(49, 130, 206, 0.3)';
                        }}
                        onClick={() => navigate('/admin/analytics')}
                        title="Click to view analytics">
                        <div style={{ position: 'absolute', top: '-20px', right: '-20px', width: '100px', height: '100px', background: 'rgba(255,255,255,0.1)', borderRadius: '50%' }}></div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px', position: 'relative', zIndex: 1 }}>
                            <div>
                                <p style={{ fontSize: '14px', opacity: 0.9, marginBottom: '5px' }}>Total Revenue</p>
                                <h2 style={{ fontSize: '32px', fontWeight: 'bold' }}>${stats.totalRevenue.toFixed(2)}</h2>
                            </div>
                            <DollarSign size={40} style={{ opacity: 0.8 }} />
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '14px', position: 'relative', zIndex: 1 }}>
                            <TrendingUp size={16} />
                            <span>All time earnings</span>
                        </div>
                        <div style={{ marginTop: '15px', paddingTop: '15px', borderTop: '1px solid rgba(255,255,255,0.3)', fontSize: '12px', opacity: 0.9 }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                                <span>This Week:</span>
                                <span style={{ fontWeight: 'bold' }}>${stats.weekRevenue?.toFixed(2) || '0.00'}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span>This Month:</span>
                                <span style={{ fontWeight: 'bold' }}>${stats.monthRevenue?.toFixed(2) || '0.00'}</span>
                            </div>
                        </div>
                    </div>

                    {/* Total Customers */}
                    <div style={{
                        background: 'linear-gradient(135deg, #805AD5, #9F7AEA)',
                        padding: '30px',
                        borderRadius: '20px',
                        color: 'white',
                        boxShadow: '0 10px 30px rgba(128, 90, 213, 0.3)',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        position: 'relative',
                        overflow: 'hidden'
                    }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-5px)';
                            e.currentTarget.style.boxShadow = '0 15px 40px rgba(128, 90, 213, 0.4)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = '0 10px 30px rgba(128, 90, 213, 0.3)';
                        }}
                        title="Customer insights">
                        <div style={{ position: 'absolute', top: '-20px', right: '-20px', width: '100px', height: '100px', background: 'rgba(255,255,255,0.1)', borderRadius: '50%' }}></div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px', position: 'relative', zIndex: 1 }}>
                            <div>
                                <p style={{ fontSize: '14px', opacity: 0.9, marginBottom: '5px' }}>Total Customers</p>
                                <h2 style={{ fontSize: '32px', fontWeight: 'bold' }}>{stats.totalCustomers}</h2>
                            </div>
                            <Users size={40} style={{ opacity: 0.8 }} />
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '14px', position: 'relative', zIndex: 1 }}>
                            <Users size={16} />
                            <span>Registered users</span>
                        </div>
                        <div style={{ marginTop: '15px', paddingTop: '15px', borderTop: '1px solid rgba(255,255,255,0.3)', fontSize: '12px', opacity: 0.9 }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span>Avg. Order Value:</span>
                                <span style={{ fontWeight: 'bold' }}>
                                    ${stats.totalOrders > 0 ? (stats.totalRevenue / stats.totalOrders).toFixed(2) : '0.00'}
                                </span>
                            </div>
                        </div>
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
                            {recentOrders.length === 0 ? (
                                <div style={{ textAlign: 'center', padding: '20px', color: '#666' }}>
                                    No recent orders
                                </div>
                            ) : recentOrders.map((order) => (
                                <div key={order.order_id} style={{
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
                                            Order #{order.order_id}
                                        </div>
                                        <div style={{ fontSize: '14px', color: '#666' }}>
                                            {order.user_name || 'Customer'} • {new Date(order.created_at).toLocaleDateString()}
                                        </div>
                                    </div>
                                    <div style={{ textAlign: 'right' }}>
                                        <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#E53E3E', marginBottom: '4px' }}>
                                            ${parseFloat(order.total_amount).toFixed(2)}
                                        </div>
                                        <span style={{
                                            padding: '4px 10px',
                                            fontSize: '12px',
                                            fontWeight: 'bold',
                                            color: 'white',
                                            background: getStatusColor(order.status),
                                            borderRadius: '20px',
                                            textTransform: 'capitalize'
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
                            {lowStockItems.length === 0 ? (
                                <div style={{ textAlign: 'center', padding: '20px', color: '#666' }}>
                                    All items are well stocked!
                                </div>
                            ) : lowStockItems.map((item) => (
                                <div key={item.toy_id} style={{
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
                                            {item.category_name || 'Uncategorized'}
                                        </div>
                                    </div>
                                    <div style={{
                                        padding: '8px 16px',
                                        background: item.stock === 0 ? '#E53E3E' : item.stock < 5 ? '#DD6B20' : '#FF9800',
                                        color: 'white',
                                        borderRadius: '10px',
                                        fontSize: '16px',
                                        fontWeight: 'bold'
                                    }}>
                                        {item.stock === 0 ? 'Out!' : `${item.stock} left`}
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
                            {topSellingToys.length === 0 ? (
                                <div style={{ textAlign: 'center', padding: '20px', color: '#666' }}>
                                    No sales data yet. Start selling to see top products!
                                </div>
                            ) : topSellingToys.map((toy, index) => (
                                <div key={toy.toy_id} style={{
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
                                            <div style={{ fontSize: '14px', color: '#666' }}>{toy.quantity_sold} sold • ${parseFloat(toy.price).toFixed(2)} each</div>
                                        </div>
                                    </div>
                                    <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#38A169' }}>
                                        ${parseFloat(toy.revenue).toFixed(2)}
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
            </div >
        </div >
    );
};

export default AdminDashboard;
