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
import { BarChart3, Download, Lock, TrendingDown, TrendingUp } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Doughnut, Line } from 'react-chartjs-2';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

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

const Reports = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { user, isAuthenticated, authLoading } = useAuth();

    const [dateRange, setDateRange] = useState('7days');
    const [reportType, setReportType] = useState('sales');

    // Mock analytics data
    const salesData = {
        totalRevenue: 45678.90,
        totalOrders: 1834,
        averageOrderValue: 24.91,
        revenueGrowth: 12.5,
        ordersGrowth: 8.3,
        topSellingProducts: [
            { name: 'LEGO Star Wars Set', sales: 156, revenue: 13984.44, category: 'Building Toys' },
            { name: 'Barbie Dreamhouse', sales: 89, revenue: 13341.11, category: 'Dolls' },
            { name: 'Hot Wheels Track Set', sales: 143, revenue: 7148.57, category: 'Vehicles' },
            { name: 'Nerf Elite Blaster', sales: 128, revenue: 4478.72, category: 'Action Figures' },
            { name: 'Teddy Bear Plush', sales: 201, revenue: 5022.99, category: 'Plush Toys' }
        ],
        categoryPerformance: [
            { category: 'Building Toys', revenue: 15420.50, orders: 245, percentage: 33.8 },
            { category: 'Dolls', revenue: 13890.30, orders: 198, percentage: 30.4 },
            { category: 'Vehicles', revenue: 8234.20, orders: 167, percentage: 18.0 },
            { category: 'Action Figures', revenue: 5123.40, orders: 134, percentage: 11.2 },
            { category: 'Plush Toys', revenue: 3010.50, orders: 90, percentage: 6.6 }
        ],
        dailySales: [
            { date: '2025-12-07', revenue: 3245.50, orders: 45 },
            { date: '2025-12-08', revenue: 4123.80, orders: 52 },
            { date: '2025-12-09', revenue: 3890.20, orders: 48 },
            { date: '2025-12-10', revenue: 5234.60, orders: 67 },
            { date: '2025-12-11', revenue: 4567.30, orders: 58 },
            { date: '2025-12-12', revenue: 6789.40, orders: 82 },
            { date: '2025-12-13', revenue: 7234.90, orders: 95 }
        ],
        lowStockAlerts: [
            { toy_name: 'Barbie Dreamhouse', stock: 3, category: 'Dolls', reorder_level: 10 },
            { toy_name: 'Nerf Elite Blaster', stock: 4, category: 'Action Figures', reorder_level: 15 },
            { toy_name: 'LEGO Star Wars Set', stock: 5, category: 'Building Toys', reorder_level: 20 },
            { toy_name: 'Hot Wheels Track Set', stock: 7, category: 'Vehicles', reorder_level: 15 }
        ]
    };

    const inventoryData = {
        totalProducts: 245,
        lowStockItems: 12,
        outOfStockItems: 3,
        totalValue: 125430.50,
        categoryDistribution: [
            { category: 'Building Toys', count: 58, percentage: 23.7 },
            { category: 'Dolls', count: 45, percentage: 18.4 },
            { category: 'Vehicles', count: 42, percentage: 17.1 },
            { category: 'Action Figures', count: 38, percentage: 15.5 },
            { category: 'Plush Toys', count: 35, percentage: 14.3 },
            { category: 'Board Games', count: 27, percentage: 11.0 }
        ]
    };


    // Auth check
    useEffect(() => {
        if (!authLoading) {
            if (!isAuthenticated) {
                navigate('/login', { state: { from: location.pathname } });
            }
        }
    }, [isAuthenticated, authLoading, navigate, location]);

    // Export report function
    const handleExportReport = (format) => {
        alert(`Exporting ${reportType} report as ${format.toUpperCase()}...`);
        // Backend integration: Generate and download report
    };

    // Get color for category
    const getCategoryColor = (index) => {
        const colors = ['#E53E3E', '#3182CE', '#38A169', '#DD6B20', '#805AD5', '#D69E2E'];
        return colors[index % colors.length];
    };

    // Loading state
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

    const currentData = reportType === 'sales' ? salesData : inventoryData;

    return (
        <div style={{ fontFamily: 'Fredoka, sans-serif', minHeight: '100vh', background: '#FFF5F5', padding: '40px 20px' }}>
            <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
                {/* Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px', flexWrap: 'wrap', gap: '20px' }}>
                    <div>
                        <h1 style={{ fontSize: '36px', fontWeight: 'bold', color: '#E53E3E', marginBottom: '10px' }}>
                            Reports & Analytics
                        </h1>
                        <p style={{ fontSize: '16px', color: '#666' }}>
                            Track sales performance, inventory, and business insights
                        </p>
                    </div>
                    <div style={{ display: 'flex', gap: '10px' }}>
                        <button
                            onClick={() => handleExportReport('pdf')}
                            style={{
                                padding: '12px 24px',
                                background: '#E53E3E',
                                color: 'white',
                                border: 'none',
                                borderRadius: '50px',
                                fontSize: '14px',
                                fontWeight: 'bold',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                transition: 'all 0.3s'
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.background = '#C53030'}
                            onMouseLeave={(e) => e.currentTarget.style.background = '#E53E3E'}>
                            <Download size={18} />
                            Export PDF
                        </button>
                        <button
                            onClick={() => handleExportReport('csv')}
                            style={{
                                padding: '12px 24px',
                                background: '#38A169',
                                color: 'white',
                                border: 'none',
                                borderRadius: '50px',
                                fontSize: '14px',
                                fontWeight: 'bold',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                transition: 'all 0.3s'
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.background = '#2F855A'}
                            onMouseLeave={(e) => e.currentTarget.style.background = '#38A169'}>
                            <Download size={18} />
                            Export CSV
                        </button>
                    </div>
                </div>


                {/* Filters */}
                <div style={{ background: 'white', padding: '25px', borderRadius: '20px', boxShadow: '0 5px 20px rgba(0,0,0,0.1)', marginBottom: '30px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
                        {/* Report Type */}
                        <div>
                            <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#666', marginBottom: '8px' }}>
                                Report Type
                            </label>
                            <select
                                value={reportType}
                                onChange={(e) => setReportType(e.target.value)}
                                style={{
                                    width: '100%',
                                    padding: '12px 20px',
                                    fontSize: '16px',
                                    border: '2px solid #FFE5E5',
                                    borderRadius: '50px',
                                    outline: 'none',
                                    fontFamily: 'Fredoka, sans-serif',
                                    cursor: 'pointer',
                                    background: 'white'
                                }}>
                                <option value="sales">Sales Report</option>
                                <option value="inventory">Inventory Report</option>
                            </select>
                        </div>

                        {/* Date Range */}
                        <div>
                            <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#666', marginBottom: '8px' }}>
                                Date Range
                            </label>
                            <select
                                value={dateRange}
                                onChange={(e) => setDateRange(e.target.value)}
                                style={{
                                    width: '100%',
                                    padding: '12px 20px',
                                    fontSize: '16px',
                                    border: '2px solid #FFE5E5',
                                    borderRadius: '50px',
                                    outline: 'none',
                                    fontFamily: 'Fredoka, sans-serif',
                                    cursor: 'pointer',
                                    background: 'white'
                                }}>
                                <option value="today">Today</option>
                                <option value="7days">Last 7 Days</option>
                                <option value="30days">Last 30 Days</option>
                                <option value="90days">Last 90 Days</option>
                                <option value="year">This Year</option>
                                <option value="custom">Custom Range</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Sales Report */}
                {reportType === 'sales' && (
                    <>
                        {/* Key Metrics */}
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '30px' }}>
                            <div style={{ background: 'linear-gradient(135deg, #38A169, #68D391)', padding: '30px', borderRadius: '20px', color: 'white', boxShadow: '0 5px 15px rgba(56, 161, 105, 0.3)' }}>
                                <div style={{ fontSize: '14px', opacity: 0.9, marginBottom: '10px' }}>Total Revenue</div>
                                <div style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '10px' }}>
                                    ${salesData.totalRevenue.toLocaleString()}
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '14px' }}>
                                    <TrendingUp size={16} />
                                    +{salesData.revenueGrowth}% from last period
                                </div>
                            </div>

                            <div style={{ background: 'linear-gradient(135deg, #3182CE, #63B3ED)', padding: '30px', borderRadius: '20px', color: 'white', boxShadow: '0 5px 15px rgba(49, 130, 206, 0.3)' }}>
                                <div style={{ fontSize: '14px', opacity: 0.9, marginBottom: '10px' }}>Total Orders</div>
                                <div style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '10px' }}>
                                    {salesData.totalOrders.toLocaleString()}
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '14px' }}>
                                    <TrendingUp size={16} />
                                    +{salesData.ordersGrowth}% from last period
                                </div>
                            </div>

                            <div style={{ background: 'linear-gradient(135deg, #805AD5, #B794F6)', padding: '30px', borderRadius: '20px', color: 'white', boxShadow: '0 5px 15px rgba(128, 90, 213, 0.3)' }}>
                                <div style={{ fontSize: '14px', opacity: 0.9, marginBottom: '10px' }}>Avg Order Value</div>
                                <div style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '10px' }}>
                                    ${salesData.averageOrderValue.toFixed(2)}
                                </div>
                                <div style={{ fontSize: '14px', opacity: 0.9 }}>
                                    Per transaction
                                </div>
                            </div>
                        </div>


                        {/* Sales Trend Chart */}
                        <div style={{ background: 'white', padding: '30px', borderRadius: '20px', boxShadow: '0 5px 20px rgba(0,0,0,0.1)', marginBottom: '30px' }}>
                            <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#333', marginBottom: '25px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <BarChart3 size={28} color="#E53E3E" />
                                Sales Trend (Last 7 Days)
                            </h2>
                            <div style={{ height: '350px' }}>
                                <Line
                                    data={{
                                        labels: salesData.dailySales.map(day =>
                                            new Date(day.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
                                        ),
                                        datasets: [
                                            {
                                                label: 'Revenue ($)',
                                                data: salesData.dailySales.map(day => day.revenue),
                                                borderColor: '#E53E3E',
                                                backgroundColor: 'rgba(229, 62, 62, 0.1)',
                                                fill: true,
                                                tension: 0.4,
                                                pointRadius: 6,
                                                pointHoverRadius: 8,
                                                pointBackgroundColor: '#E53E3E',
                                                pointBorderColor: '#fff',
                                                pointBorderWidth: 2
                                            },
                                            {
                                                label: 'Orders',
                                                data: salesData.dailySales.map(day => day.orders * 50), // Scale for visibility
                                                borderColor: '#3182CE',
                                                backgroundColor: 'rgba(49, 130, 206, 0.1)',
                                                fill: true,
                                                tension: 0.4,
                                                pointRadius: 6,
                                                pointHoverRadius: 8,
                                                pointBackgroundColor: '#3182CE',
                                                pointBorderColor: '#fff',
                                                pointBorderWidth: 2
                                            }
                                        ]
                                    }}
                                    options={{
                                        responsive: true,
                                        maintainAspectRatio: false,
                                        plugins: {
                                            legend: {
                                                display: true,
                                                position: 'top',
                                                labels: {
                                                    font: { family: 'Fredoka', size: 14 },
                                                    padding: 15,
                                                    usePointStyle: true
                                                }
                                            },
                                            tooltip: {
                                                backgroundColor: 'rgba(0, 0, 0, 0.8)',
                                                padding: 12,
                                                titleFont: { family: 'Fredoka', size: 14 },
                                                bodyFont: { family: 'Fredoka', size: 13 },
                                                callbacks: {
                                                    label: function (context) {
                                                        if (context.datasetIndex === 0) {
                                                            return `Revenue: $${context.parsed.y.toFixed(2)}`;
                                                        } else {
                                                            return `Orders: ${(context.parsed.y / 50).toFixed(0)}`;
                                                        }
                                                    }
                                                }
                                            }
                                        },
                                        scales: {
                                            y: {
                                                beginAtZero: true,
                                                grid: { color: 'rgba(0, 0, 0, 0.05)' },
                                                ticks: {
                                                    font: { family: 'Fredoka', size: 12 },
                                                    callback: function (value) {
                                                        return '$' + value.toLocaleString();
                                                    }
                                                }
                                            },
                                            x: {
                                                grid: { display: false },
                                                ticks: { font: { family: 'Fredoka', size: 12 } }
                                            }
                                        }
                                    }}
                                />
                            </div>
                        </div>

                        {/* Top Selling Products & Category Performance */}
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))', gap: '30px', marginBottom: '30px' }}>
                            {/* Top Selling Products */}
                            <div style={{ background: 'white', padding: '30px', borderRadius: '20px', boxShadow: '0 5px 20px rgba(0,0,0,0.1)' }}>
                                <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#333', marginBottom: '25px' }}>
                                    Top Selling Products
                                </h2>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                                    {salesData.topSellingProducts.map((product, index) => (
                                        <div key={index} style={{
                                            padding: '20px',
                                            background: '#FFF9F0',
                                            borderRadius: '15px',
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center',
                                            transition: 'all 0.3s'
                                        }}
                                            onMouseEnter={(e) => e.currentTarget.style.background = '#FFE8CC'}
                                            onMouseLeave={(e) => e.currentTarget.style.background = '#FFF9F0'}>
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
                                                    <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#333', marginBottom: '4px' }}>
                                                        {product.name}
                                                    </div>
                                                    <div style={{ fontSize: '14px', color: '#666' }}>
                                                        {product.sales} sales • {product.category}
                                                    </div>
                                                </div>
                                            </div>
                                            <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#38A169' }}>
                                                ${product.revenue.toLocaleString()}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>


                            {/* Category Performance */}
                            <div style={{ background: 'white', padding: '30px', borderRadius: '20px', boxShadow: '0 5px 20px rgba(0,0,0,0.1)' }}>
                                <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#333', marginBottom: '25px' }}>
                                    Revenue by Category
                                </h2>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                    {salesData.categoryPerformance.map((cat, index) => (
                                        <div key={index}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                                <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#333' }}>
                                                    {cat.category}
                                                </div>
                                                <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#38A169' }}>
                                                    ${cat.revenue.toLocaleString()}
                                                </div>
                                            </div>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                                <div style={{ flex: 1, height: '12px', background: '#FFE5E5', borderRadius: '10px', overflow: 'hidden' }}>
                                                    <div style={{
                                                        width: `${cat.percentage}%`,
                                                        height: '100%',
                                                        background: getCategoryColor(index),
                                                        transition: 'width 0.5s ease'
                                                    }} />
                                                </div>
                                                <div style={{ fontSize: '14px', fontWeight: 'bold', color: '#666', minWidth: '50px', textAlign: 'right' }}>
                                                    {cat.percentage}%
                                                </div>
                                            </div>
                                            <div style={{ fontSize: '14px', color: '#666', marginTop: '4px' }}>
                                                {cat.orders} orders
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Low Stock Alerts */}
                        <div style={{ background: 'white', padding: '30px', borderRadius: '20px', boxShadow: '0 5px 20px rgba(0,0,0,0.1)' }}>
                            <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#333', marginBottom: '25px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <span style={{ fontSize: '28px' }}>⚠️</span>
                                Low Stock Alerts
                            </h2>
                            <div style={{ overflowX: 'auto' }}>
                                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                    <thead>
                                        <tr style={{ background: '#FFF9F0' }}>
                                            <th style={{ padding: '15px', textAlign: 'left', fontSize: '14px', fontWeight: 'bold', color: '#666' }}>Product Name</th>
                                            <th style={{ padding: '15px', textAlign: 'left', fontSize: '14px', fontWeight: 'bold', color: '#666' }}>Category</th>
                                            <th style={{ padding: '15px', textAlign: 'left', fontSize: '14px', fontWeight: 'bold', color: '#666' }}>Current Stock</th>
                                            <th style={{ padding: '15px', textAlign: 'left', fontSize: '14px', fontWeight: 'bold', color: '#666' }}>Reorder Level</th>
                                            <th style={{ padding: '15px', textAlign: 'left', fontSize: '14px', fontWeight: 'bold', color: '#666' }}>Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {salesData.lowStockAlerts.map((item, index) => (
                                            <tr key={index} style={{ borderBottom: '1px solid #FFE5E5' }}>
                                                <td style={{ padding: '15px', fontSize: '16px', fontWeight: 'bold', color: '#333' }}>
                                                    {item.toy_name}
                                                </td>
                                                <td style={{ padding: '15px', fontSize: '14px', color: '#666' }}>
                                                    {item.category}
                                                </td>
                                                <td style={{ padding: '15px', fontSize: '16px', fontWeight: 'bold', color: item.stock < 5 ? '#E53E3E' : '#DD6B20' }}>
                                                    {item.stock}
                                                </td>
                                                <td style={{ padding: '15px', fontSize: '14px', color: '#666' }}>
                                                    {item.reorder_level}
                                                </td>
                                                <td style={{ padding: '15px' }}>
                                                    <span style={{
                                                        padding: '6px 12px',
                                                        fontSize: '12px',
                                                        fontWeight: 'bold',
                                                        color: 'white',
                                                        background: item.stock < 5 ? '#E53E3E' : '#DD6B20',
                                                        borderRadius: '20px'
                                                    }}>
                                                        {item.stock < 5 ? 'Critical' : 'Low'}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </>
                )}


                {/* Inventory Report */}
                {reportType === 'inventory' && (
                    <>
                        {/* Inventory Metrics */}
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '30px' }}>
                            <div style={{ background: 'linear-gradient(135deg, #3182CE, #63B3ED)', padding: '30px', borderRadius: '20px', color: 'white', boxShadow: '0 5px 15px rgba(49, 130, 206, 0.3)' }}>
                                <div style={{ fontSize: '14px', opacity: 0.9, marginBottom: '10px' }}>Total Products</div>
                                <div style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '10px' }}>
                                    {inventoryData.totalProducts}
                                </div>
                                <div style={{ fontSize: '14px', opacity: 0.9 }}>
                                    Across all categories
                                </div>
                            </div>

                            <div style={{ background: 'linear-gradient(135deg, #DD6B20, #F6AD55)', padding: '30px', borderRadius: '20px', color: 'white', boxShadow: '0 5px 15px rgba(221, 107, 32, 0.3)' }}>
                                <div style={{ fontSize: '14px', opacity: 0.9, marginBottom: '10px' }}>Low Stock Items</div>
                                <div style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '10px' }}>
                                    {inventoryData.lowStockItems}
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '14px' }}>
                                    <TrendingDown size={16} />
                                    Needs attention
                                </div>
                            </div>

                            <div style={{ background: 'linear-gradient(135deg, #E53E3E, #FF6B47)', padding: '30px', borderRadius: '20px', color: 'white', boxShadow: '0 5px 15px rgba(229, 62, 62, 0.3)' }}>
                                <div style={{ fontSize: '14px', opacity: 0.9, marginBottom: '10px' }}>Out of Stock</div>
                                <div style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '10px' }}>
                                    {inventoryData.outOfStockItems}
                                </div>
                                <div style={{ fontSize: '14px', opacity: 0.9 }}>
                                    Urgent reorder
                                </div>
                            </div>

                            <div style={{ background: 'linear-gradient(135deg, #38A169, #68D391)', padding: '30px', borderRadius: '20px', color: 'white', boxShadow: '0 5px 15px rgba(56, 161, 105, 0.3)' }}>
                                <div style={{ fontSize: '14px', opacity: 0.9, marginBottom: '10px' }}>Total Inventory Value</div>
                                <div style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '10px' }}>
                                    ${inventoryData.totalValue.toLocaleString()}
                                </div>
                                <div style={{ fontSize: '14px', opacity: 0.9 }}>
                                    Current stock value
                                </div>
                            </div>
                        </div>

                        {/* Category Distribution */}
                        < div style={{ background: 'white', padding: '30px', borderRadius: '20px', boxShadow: '0 5px 20px rgba(0,0,0,0.1)', marginBottom: '30px' }}>
                            <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#333', marginBottom: '25px' }}>
                                Inventory Distribution by Category
                            </h2>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
                                {/* Doughnut Chart Visualization */}
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '350px' }}>
                                    <Doughnut
                                        data={{
                                            labels: inventoryData.categoryDistribution.map(cat => cat.category),
                                            datasets: [{
                                                data: inventoryData.categoryDistribution.map(cat => cat.count),
                                                backgroundColor: [
                                                    '#E53E3E',
                                                    '#3182CE',
                                                    '#38A169',
                                                    '#DD6B20',
                                                    '#805AD5',
                                                    '#D69E2E'
                                                ],
                                                borderColor: '#fff',
                                                borderWidth: 3,
                                                hoverOffset: 10
                                            }]
                                        }}
                                        options={{
                                            responsive: true,
                                            maintainAspectRatio: false,
                                            plugins: {
                                                legend: {
                                                    display: false
                                                },
                                                tooltip: {
                                                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                                                    padding: 12,
                                                    titleFont: { family: 'Fredoka', size: 14 },
                                                    bodyFont: { family: 'Fredoka', size: 13 },
                                                    callbacks: {
                                                        label: function (context) {
                                                            const label = context.label || '';
                                                            const value = context.parsed || 0;
                                                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                                            const percentage = ((value / total) * 100).toFixed(1);
                                                            return `${label}: ${value} products (${percentage}%)`;
                                                        }
                                                    }
                                                }
                                            },
                                            cutout: '65%'
                                        }}
                                    />
                                </div>

                                {/* Legend */}
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', justifyContent: 'center' }}>
                                    {inventoryData.categoryDistribution.map((cat, index) => (
                                        <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                            <div style={{
                                                width: '20px',
                                                height: '20px',
                                                background: getCategoryColor(index),
                                                borderRadius: '5px'
                                            }} />
                                            <div style={{ flex: 1 }}>
                                                <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#333' }}>
                                                    {cat.category}
                                                </div>
                                                <div style={{ fontSize: '14px', color: '#666' }}>
                                                    {cat.count} products ({cat.percentage}%)
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div >
                    </>
                )
                }
            </div >
        </div >
    );
};

export default Reports;
