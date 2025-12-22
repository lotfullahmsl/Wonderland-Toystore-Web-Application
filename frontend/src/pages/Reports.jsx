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
import { AlertTriangle, BarChart3, DollarSign, Download, Lock, Package, ShoppingCart, TrendingDown, TrendingUp, XCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Doughnut, Line } from 'react-chartjs-2';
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

const Reports = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { user, isAuthenticated, authLoading } = useAuth();

    const [dateRange, setDateRange] = useState('7days');
    const [reportType, setReportType] = useState('sales');
    const [loading, setLoading] = useState(true);

    // Dynamic data from backend
    const [salesData, setSalesData] = useState({
        totalRevenue: 0,
        totalOrders: 0,
        averageOrderValue: 0,
        revenueGrowth: 0,
        ordersGrowth: 0,
        topSellingProducts: [],
        categoryPerformance: [],
        dailySales: [],
        lowStockAlerts: []
    });

    const [inventoryData, setInventoryData] = useState({
        totalProducts: 0,
        lowStockItems: 0,
        outOfStockItems: 0,
        totalValue: 0,
        categoryDistribution: []
    });

    // Fetch reports data
    useEffect(() => {
        if (isAuthenticated && user?.role === 'admin') {
            fetchReportsData();
        }
    }, [isAuthenticated, user, dateRange]);

    const fetchReportsData = async () => {
        setLoading(true);
        try {
            // Calculate date range
            const endDate = new Date();
            const startDate = new Date();
            const days = dateRange === '7days' ? 7 : dateRange === '30days' ? 30 : 90;
            startDate.setDate(startDate.getDate() - days);

            // Fetch all data in parallel
            const [dashboardRes, topProductsRes, categoryRes, trendRes, lowStockRes, inventoryCatRes] = await Promise.all([
                api.get('/analytics/dashboard'),
                api.get('/analytics/top-products?limit=10'),
                api.get('/analytics/sales-by-category'),
                api.get(`/analytics/sales-trend?days=${days}`),
                api.get('/analytics/low-stock'),
                api.get('/analytics/inventory-by-category')
            ]);

            // Update sales data
            if (dashboardRes.data.success) {
                const data = dashboardRes.data.data;
                setSalesData(prev => ({
                    ...prev,
                    totalRevenue: data.total_revenue,
                    totalOrders: data.total_orders,
                    averageOrderValue: data.total_orders > 0 ? data.total_revenue / data.total_orders : 0,
                    revenueGrowth: 0, // Can calculate if we have historical data
                    ordersGrowth: 0
                }));
            }

            // Update top products
            if (topProductsRes.data.success) {
                setSalesData(prev => ({
                    ...prev,
                    topSellingProducts: topProductsRes.data.data.map(p => ({
                        name: p.toy_name,
                        sales: p.total_sold,
                        revenue: p.total_revenue,
                        category: p.category_name || 'Uncategorized'
                    }))
                }));
            }

            // Update category performance
            if (categoryRes.data.success) {
                const categories = categoryRes.data.data;
                const totalRevenue = categories.reduce((sum, cat) => sum + cat.total_sales, 0);
                setSalesData(prev => ({
                    ...prev,
                    categoryPerformance: categories.map(cat => ({
                        category: cat.category_name,
                        revenue: cat.total_sales,
                        orders: cat.quantity_sold,
                        percentage: totalRevenue > 0 ? (cat.total_sales / totalRevenue * 100) : 0
                    }))
                }));
            }

            // Update daily sales trend
            if (trendRes.data.success) {
                setSalesData(prev => ({
                    ...prev,
                    dailySales: trendRes.data.data
                }));
            }

            // Update low stock alerts
            if (lowStockRes.data.success) {
                setSalesData(prev => ({
                    ...prev,
                    lowStockAlerts: lowStockRes.data.data.map(item => ({
                        toy_name: item.name,
                        stock: item.stock,
                        category: item.category_name || 'Uncategorized',
                        reorder_level: 10
                    }))
                }));
            }

            // Update inventory data
            if (dashboardRes.data.success && inventoryCatRes.data.success) {
                const data = dashboardRes.data.data;
                const categories = inventoryCatRes.data.data;
                const totalProducts = categories.reduce((sum, cat) => sum + cat.product_count, 0);

                setInventoryData({
                    totalProducts: data.total_products,
                    lowStockItems: data.low_stock,
                    outOfStockItems: data.out_of_stock,
                    totalValue: data.inventory_value,
                    categoryDistribution: categories.map(cat => ({
                        category: cat.category_name,
                        count: cat.product_count,
                        percentage: totalProducts > 0 ? (cat.product_count / totalProducts * 100) : 0
                    }))
                });
            }
        } catch (error) {
            console.error('Error fetching reports data:', error);
        } finally {
            setLoading(false);
        }
    };


    // Auth check
    useEffect(() => {
        if (!authLoading) {
            if (!isAuthenticated) {
                navigate('/login', { state: { from: location.pathname } });
            }
        }
    }, [isAuthenticated, authLoading, navigate, location]);

    // Export report functions
    const handleExportReport = async (format) => {
        try {
            if (format === 'pdf') {
                await handleExportPDF();
            } else if (format === 'csv') {
                await handleExportCSV();
            }
        } catch (error) {
            console.error(`Error exporting ${format}:`, error);
            alert(`Failed to export ${format.toUpperCase()}. Please try again.`);
        }
    };

    const handleExportPDF = async () => {
        try {
            // Get sales report data
            const response = await api.get('/analytics/sales-report', {
                params: {
                    days: dateRange === '7days' ? 7 : dateRange === '30days' ? 30 : 90
                }
            });

            if (response.data.success) {
                const reportData = response.data.data;

                // Create PDF content
                let pdfContent = `
WONDERLAND TOYSTORE
${reportType.toUpperCase()} REPORT
Generated: ${new Date().toLocaleString()}
Period: ${reportData.period.start_date} to ${reportData.period.end_date}

========================================
SUMMARY
========================================
Total Orders: ${reportData.summary.total_orders}
Total Revenue: $${reportData.summary.total_revenue.toFixed(2)}
Average Order Value: $${reportData.summary.average_order_value.toFixed(2)}

========================================
TOP SELLING PRODUCTS
========================================
`;
                reportData.top_products.forEach((product, index) => {
                    pdfContent += `${index + 1}. ${product.name}\n`;
                    pdfContent += `   Sales: ${product.quantity_sold} units | Revenue: $${product.revenue.toFixed(2)}\n\n`;
                });

                pdfContent += `
========================================
CATEGORY BREAKDOWN
========================================
`;
                reportData.category_breakdown.forEach(cat => {
                    pdfContent += `${cat.category}: $${cat.revenue.toFixed(2)} (${cat.quantity_sold} units)\n`;
                });

                // Create blob and download
                const blob = new Blob([pdfContent], { type: 'text/plain' });
                const url = window.URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `wonderland-${reportType}-report-${new Date().toISOString().split('T')[0]}.txt`;
                document.body.appendChild(a);
                a.click();
                window.URL.revokeObjectURL(url);
                document.body.removeChild(a);

                alert('Report exported successfully!');
            }
        } catch (error) {
            console.error('Error exporting PDF:', error);
            throw error;
        }
    };

    const handleExportCSV = async () => {
        try {
            if (reportType === 'sales') {
                // Export sales data as CSV
                let csvContent = 'Product Name,Category,Units Sold,Revenue\n';

                salesData.topSellingProducts.forEach(product => {
                    csvContent += `"${product.name}","${product.category}",${product.sales},${product.revenue.toFixed(2)}\n`;
                });

                csvContent += '\n\nCategory Performance\n';
                csvContent += 'Category,Revenue,Orders,Percentage\n';
                salesData.categoryPerformance.forEach(cat => {
                    csvContent += `"${cat.category}",${cat.revenue.toFixed(2)},${cat.orders},${cat.percentage.toFixed(2)}%\n`;
                });

                csvContent += '\n\nDaily Sales Trend\n';
                csvContent += 'Date,Revenue,Orders\n';
                salesData.dailySales.forEach(day => {
                    csvContent += `${day.date},${day.revenue.toFixed(2)},${day.order_count}\n`;
                });

                // Create blob and download
                const blob = new Blob([csvContent], { type: 'text/csv' });
                const url = window.URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `wonderland-sales-report-${new Date().toISOString().split('T')[0]}.csv`;
                document.body.appendChild(a);
                a.click();
                window.URL.revokeObjectURL(url);
                document.body.removeChild(a);

                alert('CSV exported successfully!');
            } else {
                // Export inventory data as CSV
                let csvContent = 'Category,Product Count,Total Stock,Total Value\n';

                inventoryData.categoryDistribution.forEach(cat => {
                    csvContent += `"${cat.category}",${cat.count},${cat.stock || 0},${cat.value || 0}\n`;
                });

                csvContent += '\n\nLow Stock Alerts\n';
                csvContent += 'Product Name,Current Stock,Category,Reorder Level\n';
                salesData.lowStockAlerts.forEach(item => {
                    csvContent += `"${item.toy_name}",${item.stock},"${item.category}",${item.reorder_level}\n`;
                });

                // Create blob and download
                const blob = new Blob([csvContent], { type: 'text/csv' });
                const url = window.URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `wonderland-inventory-report-${new Date().toISOString().split('T')[0]}.csv`;
                document.body.appendChild(a);
                a.click();
                window.URL.revokeObjectURL(url);
                document.body.removeChild(a);

                alert('CSV exported successfully!');
            }
        } catch (error) {
            console.error('Error exporting CSV:', error);
            throw error;
        }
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
                            {/* Total Revenue */}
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
                                }}>
                                <div style={{ position: 'absolute', top: '-20px', right: '-20px', width: '100px', height: '100px', background: 'rgba(255,255,255,0.1)', borderRadius: '50%' }}></div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px', position: 'relative', zIndex: 1 }}>
                                    <div>
                                        <p style={{ fontSize: '14px', opacity: 0.9, marginBottom: '5px' }}>Total Revenue</p>
                                        <h2 style={{ fontSize: '32px', fontWeight: 'bold' }}>${salesData.totalRevenue.toLocaleString()}</h2>
                                    </div>
                                    <DollarSign size={36} style={{ opacity: 0.8 }} />
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '14px', position: 'relative', zIndex: 1 }}>
                                    <TrendingUp size={16} />
                                    <span>+{salesData.revenueGrowth}% from last period</span>
                                </div>
                            </div>

                            {/* Total Orders */}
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
                                }}>
                                <div style={{ position: 'absolute', top: '-20px', right: '-20px', width: '100px', height: '100px', background: 'rgba(255,255,255,0.1)', borderRadius: '50%' }}></div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px', position: 'relative', zIndex: 1 }}>
                                    <div>
                                        <p style={{ fontSize: '14px', opacity: 0.9, marginBottom: '5px' }}>Total Orders</p>
                                        <h2 style={{ fontSize: '32px', fontWeight: 'bold' }}>{salesData.totalOrders.toLocaleString()}</h2>
                                    </div>
                                    <ShoppingCart size={36} style={{ opacity: 0.8 }} />
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '14px', position: 'relative', zIndex: 1 }}>
                                    <TrendingUp size={16} />
                                    <span>+{salesData.ordersGrowth}% from last period</span>
                                </div>
                            </div>

                            {/* Avg Order Value */}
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
                                }}>
                                <div style={{ position: 'absolute', top: '-20px', right: '-20px', width: '100px', height: '100px', background: 'rgba(255,255,255,0.1)', borderRadius: '50%' }}></div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px', position: 'relative', zIndex: 1 }}>
                                    <div>
                                        <p style={{ fontSize: '14px', opacity: 0.9, marginBottom: '5px' }}>Avg Order Value</p>
                                        <h2 style={{ fontSize: '32px', fontWeight: 'bold' }}>${salesData.averageOrderValue.toFixed(2)}</h2>
                                    </div>
                                    <BarChart3 size={36} style={{ opacity: 0.8 }} />
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '14px', position: 'relative', zIndex: 1 }}>
                                    <span>Per transaction</span>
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
                                                data: salesData.dailySales.map(day => day.order_count * 50), // Scale for visibility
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
                            {/* Total Products */}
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
                                }}>
                                <div style={{ position: 'absolute', top: '-20px', right: '-20px', width: '100px', height: '100px', background: 'rgba(255,255,255,0.1)', borderRadius: '50%' }}></div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px', position: 'relative', zIndex: 1 }}>
                                    <div>
                                        <p style={{ fontSize: '14px', opacity: 0.9, marginBottom: '5px' }}>Total Products</p>
                                        <h2 style={{ fontSize: '32px', fontWeight: 'bold' }}>{inventoryData.totalProducts}</h2>
                                    </div>
                                    <Package size={36} style={{ opacity: 0.8 }} />
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '14px', position: 'relative', zIndex: 1 }}>
                                    <span>Across all categories</span>
                                </div>
                            </div>

                            {/* Low Stock Items */}
                            <div style={{
                                background: 'linear-gradient(135deg, #DD6B20, #F6AD55)',
                                padding: '30px',
                                borderRadius: '20px',
                                color: 'white',
                                boxShadow: '0 10px 30px rgba(221, 107, 32, 0.3)',
                                cursor: 'pointer',
                                transition: 'all 0.3s ease',
                                position: 'relative',
                                overflow: 'hidden'
                            }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = 'translateY(-5px)';
                                    e.currentTarget.style.boxShadow = '0 15px 40px rgba(221, 107, 32, 0.4)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.boxShadow = '0 10px 30px rgba(221, 107, 32, 0.3)';
                                }}>
                                <div style={{ position: 'absolute', top: '-20px', right: '-20px', width: '100px', height: '100px', background: 'rgba(255,255,255,0.1)', borderRadius: '50%' }}></div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px', position: 'relative', zIndex: 1 }}>
                                    <div>
                                        <p style={{ fontSize: '14px', opacity: 0.9, marginBottom: '5px' }}>Low Stock Items</p>
                                        <h2 style={{ fontSize: '32px', fontWeight: 'bold' }}>{inventoryData.lowStockItems}</h2>
                                    </div>
                                    <AlertTriangle size={36} style={{ opacity: 0.8 }} />
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '14px', position: 'relative', zIndex: 1 }}>
                                    <TrendingDown size={16} />
                                    <span>Needs attention</span>
                                </div>
                            </div>

                            {/* Out of Stock */}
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
                                }}>
                                <div style={{ position: 'absolute', top: '-20px', right: '-20px', width: '100px', height: '100px', background: 'rgba(255,255,255,0.1)', borderRadius: '50%' }}></div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px', position: 'relative', zIndex: 1 }}>
                                    <div>
                                        <p style={{ fontSize: '14px', opacity: 0.9, marginBottom: '5px' }}>Out of Stock</p>
                                        <h2 style={{ fontSize: '32px', fontWeight: 'bold' }}>{inventoryData.outOfStockItems}</h2>
                                    </div>
                                    <XCircle size={36} style={{ opacity: 0.8 }} />
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '14px', position: 'relative', zIndex: 1 }}>
                                    <span>Urgent reorder</span>
                                </div>
                            </div>

                            {/* Total Inventory Value */}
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
                                }}>
                                <div style={{ position: 'absolute', top: '-20px', right: '-20px', width: '100px', height: '100px', background: 'rgba(255,255,255,0.1)', borderRadius: '50%' }}></div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px', position: 'relative', zIndex: 1 }}>
                                    <div>
                                        <p style={{ fontSize: '14px', opacity: 0.9, marginBottom: '5px' }}>Total Inventory Value</p>
                                        <h2 style={{ fontSize: '32px', fontWeight: 'bold' }}>${inventoryData.totalValue.toLocaleString()}</h2>
                                    </div>
                                    <DollarSign size={36} style={{ opacity: 0.8 }} />
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '14px', position: 'relative', zIndex: 1 }}>
                                    <span>Current stock value</span>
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
