import {
    ArcElement,
    BarElement,
    CategoryScale,
    Chart as ChartJS,
    Filler,
    Legend,
    LinearScale,
    LineElement,
    PointElement,
    Title,
    Tooltip
} from 'chart.js';
import { BarChart3, DollarSign, Lock, Package, ShoppingCart, TrendingUp, Users } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Bar, Doughnut, Line } from 'react-chartjs-2';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

// Register ChartJS components
ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    ArcElement,
    Title,
    Tooltip,
    Legend,
    Filler
);

const Analytics = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { user, isAuthenticated, authLoading } = useAuth();

    const [loading, setLoading] = useState(true);
    const [dashboardStats, setDashboardStats] = useState(null);
    const [salesByCategory, setSalesByCategory] = useState([]);
    const [topProducts, setTopProducts] = useState([]);
    const [salesTrend, setSalesTrend] = useState([]);
    const [inventoryByCategory, setInventoryByCategory] = useState([]);
    const [recentOrders, setRecentOrders] = useState([]);
    const [lowStockItems, setLowStockItems] = useState([]);
    const [selectedTimeRange, setSelectedTimeRange] = useState('30');

    // Auth check
    useEffect(() => {
        if (!authLoading) {
            if (!isAuthenticated) {
                navigate('/login', { state: { from: location.pathname } });
            } else if (user?.role !== 'admin') {
                navigate('/');
            }
        }
    }, [isAuthenticated, authLoading, user, navigate, location]);

    // Fetch analytics data
    useEffect(() => {
        if (isAuthenticated && user?.role === 'admin') {
            fetchAnalyticsData();
        }
    }, [isAuthenticated, user]);

    const fetchAnalyticsData = async () => {
        setLoading(true);
        try {
            const [stats, category, products, trend, inventory, orders, lowStock] = await Promise.all([
                api.get('/analytics/dashboard'),
                api.get('/analytics/sales-by-category'),
                api.get('/analytics/top-products?limit=5'),
                api.get('/analytics/sales-trend?days=30'),
                api.get('/analytics/inventory-by-category'),
                api.get('/analytics/recent-orders?limit=10'),
                api.get('/analytics/low-stock')
            ]);

            setDashboardStats(stats.data.data);
            setSalesByCategory(category.data.data);
            setTopProducts(products.data.data);
            setSalesTrend(trend.data.data);
            setInventoryByCategory(inventory.data.data);
            setRecentOrders(orders.data.data);
            setLowStockItems(lowStock.data.data);
        } catch (error) {
            console.error('Failed to fetch analytics:', error);
        } finally {
            setLoading(false);
        }
    };

    // Chart configurations
    const salesByCategoryChart = {
        labels: salesByCategory.map(item => item.category_name),
        datasets: [{
            label: 'Sales by Category',
            data: salesByCategory.map(item => item.total_sales),
            backgroundColor: [
                'rgba(229, 62, 62, 0.8)',
                'rgba(255, 107, 71, 0.8)',
                'rgba(56, 161, 105, 0.8)',
                'rgba(49, 130, 206, 0.8)',
                'rgba(128, 90, 213, 0.8)',
            ],
            borderColor: [
                'rgb(229, 62, 62)',
                'rgb(255, 107, 71)',
                'rgb(56, 161, 105)',
                'rgb(49, 130, 206)',
                'rgb(128, 90, 213)',
            ],
            borderWidth: 2
        }]
    };

    const salesTrendChart = {
        labels: salesTrend.map(item => item.date),
        datasets: [{
            label: 'Daily Sales',
            data: salesTrend.map(item => item.total_sales),
            fill: true,
            backgroundColor: 'rgba(229, 62, 62, 0.1)',
            borderColor: 'rgb(229, 62, 62)',
            borderWidth: 3,
            tension: 0.4,
            pointBackgroundColor: 'rgb(229, 62, 62)',
            pointBorderColor: '#fff',
            pointBorderWidth: 2,
            pointRadius: 5,
            pointHoverRadius: 7
        }]
    };

    const inventoryChart = {
        labels: inventoryByCategory.map(item => item.category_name),
        datasets: [{
            label: 'Products in Stock',
            data: inventoryByCategory.map(item => item.total_stock),
            backgroundColor: [
                'rgba(229, 62, 62, 0.7)',
                'rgba(255, 107, 71, 0.7)',
                'rgba(56, 161, 105, 0.7)',
                'rgba(49, 130, 206, 0.7)',
                'rgba(128, 90, 213, 0.7)',
            ],
            borderColor: [
                'rgb(229, 62, 62)',
                'rgb(255, 107, 71)',
                'rgb(56, 161, 105)',
                'rgb(49, 130, 206)',
                'rgb(128, 90, 213)',
            ],
            borderWidth: 2,
            borderRadius: 8
        }]
    };

    // Enhanced chart options with interactivity
    const lineChartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        interaction: {
            mode: 'index',
            intersect: false,
        },
        plugins: {
            legend: {
                display: true,
                position: 'top',
                labels: {
                    font: { family: 'Fredoka', size: 13, weight: 'bold' },
                    padding: 15,
                    usePointStyle: true,
                    boxWidth: 8,
                    boxHeight: 8
                }
            },
            tooltip: {
                enabled: true,
                backgroundColor: 'rgba(0, 0, 0, 0.8)',
                titleFont: { family: 'Fredoka', size: 14, weight: 'bold' },
                bodyFont: { family: 'Fredoka', size: 13 },
                padding: 12,
                cornerRadius: 8,
                displayColors: true,
                callbacks: {
                    label: function (context) {
                        return `Sales: $${context.parsed.y.toFixed(2)}`;
                    }
                }
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                ticks: {
                    font: { family: 'Fredoka', size: 11 },
                    callback: function (value) {
                        return '$' + value.toFixed(0);
                    }
                },
                grid: {
                    color: 'rgba(0, 0, 0, 0.05)'
                }
            },
            x: {
                ticks: {
                    font: { family: 'Fredoka', size: 11 },
                    maxRotation: 45,
                    minRotation: 45
                },
                grid: {
                    display: false
                }
            }
        }
    };

    const doughnutChartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: true,
                position: 'right',
                labels: {
                    font: { family: 'Fredoka', size: 13, weight: 'bold' },
                    padding: 15,
                    usePointStyle: true,
                    boxWidth: 15,
                    boxHeight: 15,
                    generateLabels: function (chart) {
                        const data = chart.data;
                        if (data.labels.length && data.datasets.length) {
                            return data.labels.map((label, i) => {
                                const value = data.datasets[0].data[i];
                                const total = data.datasets[0].data.reduce((a, b) => a + b, 0);
                                const percentage = ((value / total) * 100).toFixed(1);
                                return {
                                    text: `${label}: ${percentage}%`,
                                    fillStyle: data.datasets[0].backgroundColor[i],
                                    hidden: false,
                                    index: i
                                };
                            });
                        }
                        return [];
                    }
                }
            },
            tooltip: {
                enabled: true,
                backgroundColor: 'rgba(0, 0, 0, 0.8)',
                titleFont: { family: 'Fredoka', size: 14, weight: 'bold' },
                bodyFont: { family: 'Fredoka', size: 13 },
                padding: 12,
                cornerRadius: 8,
                callbacks: {
                    label: function (context) {
                        const label = context.label || '';
                        const value = context.parsed || 0;
                        const total = context.dataset.data.reduce((a, b) => a + b, 0);
                        const percentage = ((value / total) * 100).toFixed(1);
                        return `${label}: $${value.toFixed(2)} (${percentage}%)`;
                    }
                }
            }
        }
    };

    const barChartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        interaction: {
            mode: 'index',
            intersect: false,
        },
        plugins: {
            legend: {
                display: true,
                position: 'top',
                labels: {
                    font: { family: 'Fredoka', size: 13, weight: 'bold' },
                    padding: 15,
                    usePointStyle: true,
                    boxWidth: 8,
                    boxHeight: 8
                }
            },
            tooltip: {
                enabled: true,
                backgroundColor: 'rgba(0, 0, 0, 0.8)',
                titleFont: { family: 'Fredoka', size: 14, weight: 'bold' },
                bodyFont: { family: 'Fredoka', size: 13 },
                padding: 12,
                cornerRadius: 8,
                callbacks: {
                    label: function (context) {
                        return `Stock: ${context.parsed.y} units`;
                    }
                }
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                ticks: {
                    font: { family: 'Fredoka', size: 11 },
                    callback: function (value) {
                        return value + ' units';
                    }
                },
                grid: {
                    color: 'rgba(0, 0, 0, 0.05)'
                }
            },
            x: {
                ticks: {
                    font: { family: 'Fredoka', size: 11 }
                },
                grid: {
                    display: false
                }
            }
        }
    };

    // Loading state
    if (authLoading || loading) {
        return (
            <div style={{ fontFamily: 'Fredoka, sans-serif', minHeight: '100vh', background: '#FFF5F5', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '48px', marginBottom: '20px' }}>📊</div>
                    <p style={{ fontSize: '18px', color: '#666' }}>Loading analytics...</p>
                </div>
            </div>
        );
    }

    // Access denied
    if (!isAuthenticated || user?.role !== 'admin') {
        return (
            <div style={{ fontFamily: 'Fredoka, sans-serif', minHeight: '100vh', background: '#FFF5F5', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
                <div style={{ background: 'white', padding: '60px 40px', borderRadius: '25px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', textAlign: 'center', maxWidth: '500px' }}>
                    <div style={{ width: '100px', height: '100px', background: 'linear-gradient(135deg, #E53E3E, #FF6B47)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 30px' }}>
                        <Lock size={50} color="white" />
                    </div>
                    <h1 style={{ fontSize: '32px', fontWeight: 'bold', color: '#E53E3E', marginBottom: '15px' }}>Access Denied</h1>
                    <p style={{ fontSize: '18px', color: '#666', marginBottom: '30px' }}>Administrator credentials required.</p>
                    <button onClick={() => navigate('/')} style={{ padding: '15px 40px', background: 'linear-gradient(135deg, #E53E3E, #FF6B47)', color: 'white', border: 'none', borderRadius: '50px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer' }}>Go to Home</button>
                </div>
            </div>
        );
    }

    return (
        <div style={{ fontFamily: 'Fredoka, sans-serif', minHeight: '100vh', background: '#FFF5F5', padding: '40px 20px' }}>
            <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
                {/* Header */}
                <div style={{ marginBottom: '40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <h1 style={{ fontSize: '36px', fontWeight: 'bold', color: '#E53E3E', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '15px' }}>
                            <BarChart3 size={40} />
                            Analytics Dashboard
                        </h1>
                        <p style={{ fontSize: '16px', color: '#666' }}>
                            Comprehensive business insights and performance metrics
                        </p>
                    </div>
                    <button
                        onClick={fetchAnalyticsData}
                        style={{
                            padding: '12px 24px',
                            background: 'linear-gradient(135deg, #38A169, #48BB78)',
                            color: 'white',
                            border: 'none',
                            borderRadius: '12px',
                            fontSize: '15px',
                            fontWeight: 'bold',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            boxShadow: '0 4px 15px rgba(56, 161, 105, 0.3)'
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-2px)';
                            e.currentTarget.style.boxShadow = '0 6px 20px rgba(56, 161, 105, 0.4)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = '0 4px 15px rgba(56, 161, 105, 0.3)';
                        }}>
                        🔄 Refresh Data
                    </button>
                </div>

                {/* Stats Cards */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '40px' }}>
                    {/* Total Revenue */}
                    <div style={{
                        background: 'linear-gradient(135deg, #E53E3E, #FF6B47)',
                        padding: '30px',
                        borderRadius: '20px',
                        boxShadow: '0 10px 30px rgba(229, 62, 62, 0.3)',
                        color: 'white',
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
                        title="Click to view detailed revenue breakdown">
                        <div style={{ position: 'absolute', top: '-20px', right: '-20px', width: '100px', height: '100px', background: 'rgba(255,255,255,0.1)', borderRadius: '50%' }}></div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px', position: 'relative', zIndex: 1 }}>
                            <div>
                                <p style={{ fontSize: '14px', opacity: 0.9, marginBottom: '5px' }}>Total Revenue</p>
                                <h2 style={{ fontSize: '32px', fontWeight: 'bold' }}>${dashboardStats?.total_revenue?.toFixed(2) || '0.00'}</h2>
                            </div>
                            <DollarSign size={40} style={{ opacity: 0.8 }} />
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '14px', position: 'relative', zIndex: 1 }}>
                            <TrendingUp size={16} />
                            <span>All time earnings</span>
                        </div>
                        <div style={{ marginTop: '15px', paddingTop: '15px', borderTop: '1px solid rgba(255,255,255,0.3)', fontSize: '12px', opacity: 0.9 }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                                <span>Today:</span>
                                <span style={{ fontWeight: 'bold' }}>${dashboardStats?.today_sales?.toFixed(2) || '0.00'}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span>This Month:</span>
                                <span style={{ fontWeight: 'bold' }}>${dashboardStats?.month_revenue?.toFixed(2) || '0.00'}</span>
                            </div>
                        </div>
                    </div>

                    {/* Total Orders */}
                    <div style={{
                        background: 'linear-gradient(135deg, #38A169, #48BB78)',
                        padding: '30px',
                        borderRadius: '20px',
                        boxShadow: '0 10px 30px rgba(56, 161, 105, 0.3)',
                        color: 'white',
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
                        title="Click to view order details">
                        <div style={{ position: 'absolute', top: '-20px', right: '-20px', width: '100px', height: '100px', background: 'rgba(255,255,255,0.1)', borderRadius: '50%' }}></div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px', position: 'relative', zIndex: 1 }}>
                            <div>
                                <p style={{ fontSize: '14px', opacity: 0.9, marginBottom: '5px' }}>Total Orders</p>
                                <h2 style={{ fontSize: '32px', fontWeight: 'bold' }}>{dashboardStats?.total_orders || 0}</h2>
                            </div>
                            <ShoppingCart size={40} style={{ opacity: 0.8 }} />
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '14px', position: 'relative', zIndex: 1 }}>
                            <TrendingUp size={16} />
                            <span>Completed orders</span>
                        </div>
                        <div style={{ marginTop: '15px', paddingTop: '15px', borderTop: '1px solid rgba(255,255,255,0.3)', fontSize: '12px', opacity: 0.9 }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                                <span>Today:</span>
                                <span style={{ fontWeight: 'bold' }}>{dashboardStats?.today_orders || 0} orders</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span>Pending:</span>
                                <span style={{ fontWeight: 'bold' }}>{dashboardStats?.pending_orders || 0} orders</span>
                            </div>
                        </div>
                    </div>

                    {/* Total Products */}
                    <div style={{
                        background: 'linear-gradient(135deg, #3182CE, #4299E1)',
                        padding: '30px',
                        borderRadius: '20px',
                        boxShadow: '0 10px 30px rgba(49, 130, 206, 0.3)',
                        color: 'white',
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
                        onClick={() => navigate('/admin/inventory')}
                        title="Click to view inventory">
                        <div style={{ position: 'absolute', top: '-20px', right: '-20px', width: '100px', height: '100px', background: 'rgba(255,255,255,0.1)', borderRadius: '50%' }}></div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px', position: 'relative', zIndex: 1 }}>
                            <div>
                                <p style={{ fontSize: '14px', opacity: 0.9, marginBottom: '5px' }}>Total Products</p>
                                <h2 style={{ fontSize: '32px', fontWeight: 'bold' }}>{dashboardStats?.total_products || 0}</h2>
                            </div>
                            <Package size={40} style={{ opacity: 0.8 }} />
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '14px', position: 'relative', zIndex: 1 }}>
                            <Package size={16} />
                            <span>In inventory</span>
                        </div>
                        <div style={{ marginTop: '15px', paddingTop: '15px', borderTop: '1px solid rgba(255,255,255,0.3)', fontSize: '12px', opacity: 0.9 }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                                <span>Low Stock:</span>
                                <span style={{ fontWeight: 'bold', color: '#FFF3CD' }}>{dashboardStats?.low_stock || 0} items</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span>Out of Stock:</span>
                                <span style={{ fontWeight: 'bold', color: '#FFB3B3' }}>{dashboardStats?.out_of_stock || 0} items</span>
                            </div>
                        </div>
                    </div>

                    {/* Total Customers */}
                    <div style={{
                        background: 'linear-gradient(135deg, #805AD5, #9F7AEA)',
                        padding: '30px',
                        borderRadius: '20px',
                        boxShadow: '0 10px 30px rgba(128, 90, 213, 0.3)',
                        color: 'white',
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
                        title="Click to view customer insights">
                        <div style={{ position: 'absolute', top: '-20px', right: '-20px', width: '100px', height: '100px', background: 'rgba(255,255,255,0.1)', borderRadius: '50%' }}></div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px', position: 'relative', zIndex: 1 }}>
                            <div>
                                <p style={{ fontSize: '14px', opacity: 0.9, marginBottom: '5px' }}>Total Customers</p>
                                <h2 style={{ fontSize: '32px', fontWeight: 'bold' }}>{dashboardStats?.total_customers || 0}</h2>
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
                                    ${dashboardStats?.total_orders > 0 ? (dashboardStats?.total_revenue / dashboardStats?.total_orders).toFixed(2) : '0.00'}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Charts Row 1 */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))', gap: '30px', marginBottom: '30px' }}>
                    {/* Sales Trend Chart */}
                    <div style={{
                        background: 'white',
                        padding: '30px',
                        borderRadius: '20px',
                        boxShadow: '0 5px 20px rgba(0,0,0,0.1)',
                        transition: 'all 0.3s ease',
                        cursor: 'pointer'
                    }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.boxShadow = '0 8px 30px rgba(0,0,0,0.15)';
                            e.currentTarget.style.transform = 'translateY(-2px)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
                            e.currentTarget.style.transform = 'translateY(0)';
                        }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                            <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: '#333', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                📈 Sales Trend
                            </h3>
                            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                                <div style={{ fontSize: '14px', color: '#666', background: '#E6FFFA', padding: '6px 12px', borderRadius: '8px', fontWeight: 'bold', color: '#38A169', marginRight: '10px' }}>
                                    Total: ${salesTrend.reduce((sum, item) => sum + item.total_sales, 0).toFixed(2)}
                                </div>
                                {['7', '30', '90'].map(days => (
                                    <button
                                        key={days}
                                        onClick={async () => {
                                            setSelectedTimeRange(days);
                                            try {
                                                const trend = await api.get(`/analytics/sales-trend?days=${days}`);
                                                setSalesTrend(trend.data.data);
                                            } catch (error) {
                                                console.error('Failed to fetch sales trend:', error);
                                            }
                                        }}
                                        style={{
                                            padding: '6px 12px',
                                            background: selectedTimeRange === days ? 'linear-gradient(135deg, #E53E3E, #FF6B47)' : '#F7FAFC',
                                            color: selectedTimeRange === days ? 'white' : '#666',
                                            border: 'none',
                                            borderRadius: '8px',
                                            fontSize: '13px',
                                            fontWeight: 'bold',
                                            cursor: 'pointer',
                                            transition: 'all 0.2s ease'
                                        }}
                                        onMouseEnter={(e) => {
                                            if (selectedTimeRange !== days) {
                                                e.currentTarget.style.background = '#E2E8F0';
                                            }
                                        }}
                                        onMouseLeave={(e) => {
                                            if (selectedTimeRange !== days) {
                                                e.currentTarget.style.background = '#F7FAFC';
                                            }
                                        }}>
                                        {days}D
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div style={{ height: '320px' }}>
                            {salesTrend.length > 0 ? (
                                <Line data={salesTrendChart} options={lineChartOptions} />
                            ) : (
                                <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#999' }}>
                                    <div style={{ textAlign: 'center' }}>
                                        <TrendingUp size={48} style={{ opacity: 0.3, marginBottom: '10px' }} />
                                        <p>No sales data available</p>
                                    </div>
                                </div>
                            )}
                        </div>
                        <div style={{ marginTop: '15px', padding: '15px', background: '#F7FAFC', borderRadius: '12px', display: 'flex', justifyContent: 'space-around', fontSize: '13px' }}>
                            <div style={{ textAlign: 'center' }}>
                                <div style={{ color: '#666', marginBottom: '5px' }}>Peak Day</div>
                                <div style={{ fontWeight: 'bold', color: '#E53E3E' }}>
                                    ${Math.max(...salesTrend.map(d => d.total_sales)).toFixed(2)}
                                </div>
                            </div>
                            <div style={{ textAlign: 'center' }}>
                                <div style={{ color: '#666', marginBottom: '5px' }}>Average</div>
                                <div style={{ fontWeight: 'bold', color: '#3182CE' }}>
                                    ${(salesTrend.reduce((sum, item) => sum + item.total_sales, 0) / salesTrend.length).toFixed(2)}
                                </div>
                            </div>
                            <div style={{ textAlign: 'center' }}>
                                <div style={{ color: '#666', marginBottom: '5px' }}>Trend</div>
                                <div style={{ fontWeight: 'bold', color: '#38A169' }}>
                                    {salesTrend.length > 1 && salesTrend[salesTrend.length - 1].total_sales > salesTrend[0].total_sales ? '📈 Up' : '📉 Down'}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sales by Category */}
                    <div style={{
                        background: 'white',
                        padding: '30px',
                        borderRadius: '20px',
                        boxShadow: '0 5px 20px rgba(0,0,0,0.1)',
                        transition: 'all 0.3s ease',
                        cursor: 'pointer'
                    }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.boxShadow = '0 8px 30px rgba(0,0,0,0.15)';
                            e.currentTarget.style.transform = 'translateY(-2px)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
                            e.currentTarget.style.transform = 'translateY(0)';
                        }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                            <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: '#333', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                🎯 Sales by Category
                            </h3>
                            <div style={{ fontSize: '14px', color: '#666', background: '#FFF5F5', padding: '6px 12px', borderRadius: '8px', fontWeight: 'bold', color: '#E53E3E' }}>
                                {salesByCategory.length} Categories
                            </div>
                        </div>
                        <div style={{ height: '320px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                            {salesByCategory.length > 0 ? (
                                <Doughnut data={salesByCategoryChart} options={doughnutChartOptions} />
                            ) : (
                                <div style={{ textAlign: 'center', color: '#999' }}>
                                    <BarChart3 size={48} style={{ opacity: 0.3, marginBottom: '10px' }} />
                                    <p>No category data available</p>
                                </div>
                            )}
                        </div>
                        <div style={{ marginTop: '15px', padding: '15px', background: '#F7FAFC', borderRadius: '12px', fontSize: '13px' }}>
                            <div style={{ fontWeight: 'bold', color: '#333', marginBottom: '8px' }}>Top Category</div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span style={{ color: '#666' }}>
                                    {salesByCategory.length > 0 ? salesByCategory.reduce((max, cat) => cat.total_sales > max.total_sales ? cat : max).category_name : 'N/A'}
                                </span>
                                <span style={{ fontWeight: 'bold', color: '#38A169' }}>
                                    ${salesByCategory.length > 0 ? salesByCategory.reduce((max, cat) => cat.total_sales > max.total_sales ? cat : max).total_sales.toFixed(2) : '0.00'}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Charts Row 2 */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))', gap: '30px', marginBottom: '30px' }}>
                    {/* Inventory by Category */}
                    <div style={{
                        background: 'white',
                        padding: '30px',
                        borderRadius: '20px',
                        boxShadow: '0 5px 20px rgba(0,0,0,0.1)',
                        transition: 'all 0.3s ease',
                        cursor: 'pointer'
                    }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.boxShadow = '0 8px 30px rgba(0,0,0,0.15)';
                            e.currentTarget.style.transform = 'translateY(-2px)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
                            e.currentTarget.style.transform = 'translateY(0)';
                        }}
                        onClick={() => navigate('/admin/inventory')}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                            <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: '#333', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                📦 Inventory by Category
                            </h3>
                            <div style={{ fontSize: '14px', color: '#666', background: '#EBF8FF', padding: '6px 12px', borderRadius: '8px', fontWeight: 'bold', color: '#3182CE' }}>
                                {inventoryByCategory.reduce((sum, cat) => sum + cat.total_stock, 0)} Total Units
                            </div>
                        </div>
                        <div style={{ height: '320px' }}>
                            {inventoryByCategory.length > 0 ? (
                                <Bar data={inventoryChart} options={barChartOptions} />
                            ) : (
                                <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#999' }}>
                                    <div style={{ textAlign: 'center' }}>
                                        <Package size={48} style={{ opacity: 0.3, marginBottom: '10px' }} />
                                        <p>No inventory data available</p>
                                    </div>
                                </div>
                            )}
                        </div>
                        <div style={{ marginTop: '15px', padding: '15px', background: '#F7FAFC', borderRadius: '12px', display: 'flex', justifyContent: 'space-around', fontSize: '13px' }}>
                            <div style={{ textAlign: 'center' }}>
                                <div style={{ color: '#666', marginBottom: '5px' }}>Highest Stock</div>
                                <div style={{ fontWeight: 'bold', color: '#38A169' }}>
                                    {inventoryByCategory.length > 0 ? inventoryByCategory.reduce((max, cat) => cat.total_stock > max.total_stock ? cat : max).category_name : 'N/A'}
                                </div>
                            </div>
                            <div style={{ textAlign: 'center' }}>
                                <div style={{ color: '#666', marginBottom: '5px' }}>Total Value</div>
                                <div style={{ fontWeight: 'bold', color: '#805AD5' }}>
                                    ${inventoryByCategory.reduce((sum, cat) => sum + cat.total_value, 0).toFixed(2)}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Top Selling Products */}
                    <div style={{
                        background: 'white',
                        padding: '30px',
                        borderRadius: '20px',
                        boxShadow: '0 5px 20px rgba(0,0,0,0.1)',
                        transition: 'all 0.3s ease'
                    }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.boxShadow = '0 8px 30px rgba(0,0,0,0.15)';
                            e.currentTarget.style.transform = 'translateY(-2px)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
                            e.currentTarget.style.transform = 'translateY(0)';
                        }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                            <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: '#333', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                🏆 Top Selling Products
                            </h3>
                            <div style={{ fontSize: '14px', color: '#666', background: '#FFFAF0', padding: '6px 12px', borderRadius: '8px', fontWeight: 'bold', color: '#DD6B20' }}>
                                Top 5
                            </div>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxHeight: '380px', overflowY: 'auto' }}>
                            {topProducts.length > 0 ? topProducts.map((product, index) => (
                                <div
                                    key={index}
                                    style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        padding: '15px',
                                        background: index === 0 ? 'linear-gradient(135deg, #FFF5F5, #FED7D7)' : '#FFF9F0',
                                        borderRadius: '12px',
                                        border: index === 0 ? '2px solid #FC8181' : '2px solid #FFE8CC',
                                        cursor: 'pointer',
                                        transition: 'all 0.2s ease'
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.transform = 'translateX(5px)';
                                        e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.transform = 'translateX(0)';
                                        e.currentTarget.style.boxShadow = 'none';
                                    }}
                                    title={`Click to view ${product.toy_name} details`}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px', flex: 1 }}>
                                        <div style={{
                                            width: '45px',
                                            height: '45px',
                                            background: index === 0 ? 'linear-gradient(135deg, #FFD700, #FFA500)' : 'linear-gradient(135deg, #E53E3E, #FF6B47)',
                                            borderRadius: '50%',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            color: 'white',
                                            fontWeight: 'bold',
                                            fontSize: '18px',
                                            boxShadow: '0 4px 10px rgba(0,0,0,0.2)'
                                        }}>
                                            {index === 0 ? '👑' : index + 1}
                                        </div>
                                        <div style={{ flex: 1 }}>
                                            <p style={{ fontSize: '16px', fontWeight: 'bold', color: '#333', marginBottom: '4px' }}>{product.toy_name}</p>
                                            <div style={{ display: 'flex', gap: '15px', fontSize: '13px', color: '#666' }}>
                                                <span>📦 {product.total_sold} sold</span>
                                                <span>💰 ${product.price?.toFixed(2)}/unit</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div style={{ textAlign: 'right' }}>
                                        <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#38A169', marginBottom: '4px' }}>
                                            ${product.total_revenue?.toFixed(2)}
                                        </div>
                                        <div style={{ fontSize: '12px', color: '#666', background: '#E6FFFA', padding: '2px 8px', borderRadius: '10px' }}>
                                            {product.category_name}
                                        </div>
                                    </div>
                                </div>
                            )) : (
                                <div style={{ textAlign: 'center', padding: '40px', color: '#999' }}>
                                    <Package size={48} style={{ opacity: 0.3, marginBottom: '10px' }} />
                                    <p>No sales data available</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Charts Row 3 - Recent Orders & Low Stock Alerts */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))', gap: '30px', marginBottom: '30px' }}>
                    {/* Recent Orders */}
                    <div style={{
                        background: 'white',
                        padding: '30px',
                        borderRadius: '20px',
                        boxShadow: '0 5px 20px rgba(0,0,0,0.1)',
                        transition: 'all 0.3s ease'
                    }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.boxShadow = '0 8px 30px rgba(0,0,0,0.15)';
                            e.currentTarget.style.transform = 'translateY(-2px)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
                            e.currentTarget.style.transform = 'translateY(0)';
                        }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                            <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: '#333', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                🛍️ Recent Orders
                            </h3>
                            <button
                                onClick={() => navigate('/admin/orders')}
                                style={{
                                    fontSize: '14px',
                                    color: '#3182CE',
                                    background: '#EBF8FF',
                                    padding: '6px 12px',
                                    borderRadius: '8px',
                                    fontWeight: 'bold',
                                    border: 'none',
                                    cursor: 'pointer',
                                    transition: 'all 0.2s ease'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.background = '#3182CE';
                                    e.currentTarget.style.color = 'white';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.background = '#EBF8FF';
                                    e.currentTarget.style.color = '#3182CE';
                                }}>
                                View All →
                            </button>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxHeight: '380px', overflowY: 'auto' }}>
                            {recentOrders.length > 0 ? recentOrders.slice(0, 5).map((order, index) => (
                                <div
                                    key={index}
                                    style={{
                                        padding: '15px',
                                        background: '#F7FAFC',
                                        borderRadius: '12px',
                                        border: '2px solid #E2E8F0',
                                        cursor: 'pointer',
                                        transition: 'all 0.2s ease'
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.borderColor = '#3182CE';
                                        e.currentTarget.style.transform = 'translateX(5px)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.borderColor = '#E2E8F0';
                                        e.currentTarget.style.transform = 'translateX(0)';
                                    }}
                                    onClick={() => navigate('/admin/orders')}
                                    title={`Order #${order.order_id}`}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                            <div style={{
                                                width: '35px',
                                                height: '35px',
                                                background: 'linear-gradient(135deg, #38A169, #48BB78)',
                                                borderRadius: '8px',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                color: 'white',
                                                fontWeight: 'bold',
                                                fontSize: '14px'
                                            }}>
                                                #{order.order_id}
                                            </div>
                                            <div>
                                                <p style={{ fontSize: '14px', fontWeight: 'bold', color: '#333' }}>
                                                    {order.user_name || `User ${order.user_id}`}
                                                </p>
                                                <p style={{ fontSize: '12px', color: '#666' }}>
                                                    {new Date(order.created_at).toLocaleDateString()}
                                                </p>
                                            </div>
                                        </div>
                                        <div style={{ textAlign: 'right' }}>
                                            <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#38A169' }}>
                                                ${order.total_amount?.toFixed(2)}
                                            </div>
                                            <div style={{
                                                fontSize: '11px',
                                                color: order.status === 'delivered' ? '#38A169' : order.status === 'pending' ? '#DD6B20' : '#3182CE',
                                                background: order.status === 'delivered' ? '#E6FFFA' : order.status === 'pending' ? '#FFFAF0' : '#EBF8FF',
                                                padding: '2px 8px',
                                                borderRadius: '10px',
                                                fontWeight: 'bold',
                                                textTransform: 'capitalize'
                                            }}>
                                                {order.status}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )) : (
                                <div style={{ textAlign: 'center', padding: '40px', color: '#999' }}>
                                    <ShoppingCart size={48} style={{ opacity: 0.3, marginBottom: '10px' }} />
                                    <p>No recent orders</p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Low Stock Alerts */}
                    <div style={{
                        background: 'white',
                        padding: '30px',
                        borderRadius: '20px',
                        boxShadow: '0 5px 20px rgba(0,0,0,0.1)',
                        transition: 'all 0.3s ease'
                    }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.boxShadow = '0 8px 30px rgba(0,0,0,0.15)';
                            e.currentTarget.style.transform = 'translateY(-2px)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
                            e.currentTarget.style.transform = 'translateY(0)';
                        }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                            <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: '#333', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                ⚠️ Low Stock Alerts
                            </h3>
                            <div style={{
                                fontSize: '14px',
                                color: '#E53E3E',
                                background: '#FFF5F5',
                                padding: '6px 12px',
                                borderRadius: '8px',
                                fontWeight: 'bold'
                            }}>
                                {lowStockItems.length} Items
                            </div>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxHeight: '380px', overflowY: 'auto' }}>
                            {lowStockItems.length > 0 ? lowStockItems.slice(0, 5).map((item, index) => (
                                <div
                                    key={index}
                                    style={{
                                        padding: '15px',
                                        background: item.stock === 0 ? '#FFF5F5' : '#FFFAF0',
                                        borderRadius: '12px',
                                        border: item.stock === 0 ? '2px solid #FC8181' : '2px solid #FBD38D',
                                        cursor: 'pointer',
                                        transition: 'all 0.2s ease'
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.transform = 'translateX(5px)';
                                        e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.transform = 'translateX(0)';
                                        e.currentTarget.style.boxShadow = 'none';
                                    }}
                                    onClick={() => navigate('/admin/inventory')}
                                    title={`Click to restock ${item.name}`}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <div style={{ flex: 1 }}>
                                            <p style={{ fontSize: '15px', fontWeight: 'bold', color: '#333', marginBottom: '6px' }}>
                                                {item.name}
                                            </p>
                                            <div style={{ display: 'flex', gap: '12px', fontSize: '12px', color: '#666' }}>
                                                <span>💰 ${item.price?.toFixed(2)}</span>
                                                <span>📦 {item.category_name || 'N/A'}</span>
                                            </div>
                                        </div>
                                        <div style={{ textAlign: 'right' }}>
                                            <div style={{
                                                fontSize: '20px',
                                                fontWeight: 'bold',
                                                color: item.stock === 0 ? '#E53E3E' : '#DD6B20',
                                                marginBottom: '4px'
                                            }}>
                                                {item.stock === 0 ? '❌' : '⚠️'} {item.stock}
                                            </div>
                                            <div style={{ fontSize: '11px', color: '#666' }}>
                                                {item.stock === 0 ? 'Out of Stock' : 'Low Stock'}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )) : (
                                <div style={{ textAlign: 'center', padding: '40px', color: '#999' }}>
                                    <Package size={48} style={{ opacity: 0.3, marginBottom: '10px' }} />
                                    <p>All items well stocked! 🎉</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Quick Actions Bar */}
                <div style={{
                    background: 'linear-gradient(135deg, #667EEA, #764BA2)',
                    padding: '30px',
                    borderRadius: '20px',
                    boxShadow: '0 10px 30px rgba(102, 126, 234, 0.3)',
                    marginBottom: '30px'
                }}>
                    <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: 'white', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        ⚡ Quick Actions
                    </h3>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
                        <button
                            onClick={() => navigate('/admin/inventory')}
                            style={{
                                padding: '15px 20px',
                                background: 'rgba(255,255,255,0.2)',
                                border: '2px solid rgba(255,255,255,0.3)',
                                borderRadius: '12px',
                                color: 'white',
                                fontSize: '15px',
                                fontWeight: 'bold',
                                cursor: 'pointer',
                                transition: 'all 0.2s ease',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '10px'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.background = 'rgba(255,255,255,0.3)';
                                e.currentTarget.style.transform = 'translateY(-2px)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.background = 'rgba(255,255,255,0.2)';
                                e.currentTarget.style.transform = 'translateY(0)';
                            }}>
                            📦 Manage Inventory
                        </button>
                        <button
                            onClick={() => navigate('/admin/orders')}
                            style={{
                                padding: '15px 20px',
                                background: 'rgba(255,255,255,0.2)',
                                border: '2px solid rgba(255,255,255,0.3)',
                                borderRadius: '12px',
                                color: 'white',
                                fontSize: '15px',
                                fontWeight: 'bold',
                                cursor: 'pointer',
                                transition: 'all 0.2s ease',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '10px'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.background = 'rgba(255,255,255,0.3)';
                                e.currentTarget.style.transform = 'translateY(-2px)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.background = 'rgba(255,255,255,0.2)';
                                e.currentTarget.style.transform = 'translateY(0)';
                            }}>
                            🛒 View Orders
                        </button>
                        <button
                            onClick={() => navigate('/admin/reports')}
                            style={{
                                padding: '15px 20px',
                                background: 'rgba(255,255,255,0.2)',
                                border: '2px solid rgba(255,255,255,0.3)',
                                borderRadius: '12px',
                                color: 'white',
                                fontSize: '15px',
                                fontWeight: 'bold',
                                cursor: 'pointer',
                                transition: 'all 0.2s ease',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '10px'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.background = 'rgba(255,255,255,0.3)';
                                e.currentTarget.style.transform = 'translateY(-2px)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.background = 'rgba(255,255,255,0.2)';
                                e.currentTarget.style.transform = 'translateY(0)';
                            }}>
                            📊 Generate Reports
                        </button>
                        <button
                            onClick={() => navigate('/promotions')}
                            style={{
                                padding: '15px 20px',
                                background: 'rgba(255,255,255,0.2)',
                                border: '2px solid rgba(255,255,255,0.3)',
                                borderRadius: '12px',
                                color: 'white',
                                fontSize: '15px',
                                fontWeight: 'bold',
                                cursor: 'pointer',
                                transition: 'all 0.2s ease',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '10px'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.background = 'rgba(255,255,255,0.3)';
                                e.currentTarget.style.transform = 'translateY(-2px)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.background = 'rgba(255,255,255,0.2)';
                                e.currentTarget.style.transform = 'translateY(0)';
                            }}>
                            🎁 Manage Promotions
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Analytics;
