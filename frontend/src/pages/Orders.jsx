import { CheckCircle, DollarSign, Eye, Lock, Package, Search, ShoppingCart, TrendingUp, Truck, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const Orders = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { user, isAuthenticated, authLoading } = useAuth();

    const [orders, setOrders] = useState([]);


    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [showDetailsModal, setShowDetailsModal] = useState(false);

    // Fetch orders from API
    useEffect(() => {
        if (isAuthenticated && user?.role === 'admin') {
            fetchOrders();
        }
    }, [isAuthenticated, user]);

    const fetchOrders = async () => {
        try {
            const response = await api.get('/orders/all');
            if (response.data.success) {
                setOrders(response.data.data || []);
            }
        } catch (error) {
            console.error('Error fetching orders:', error);
            alert('Failed to load orders');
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

    // Filter orders
    const filteredOrders = orders.filter(order => {
        const matchesSearch =
            order.order_id.toString().includes(searchTerm) ||
            order.customer_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            order.customer_email.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = filterStatus === 'all' || order.status === filterStatus;
        return matchesSearch && matchesStatus;
    });

    // Get status color
    const getStatusColor = (status) => {
        switch (status) {
            case 'delivered': return '#4CAF50';
            case 'shipped': return '#2196F3';
            case 'pending': return '#FF9800';
            default: return '#666';
        }
    };

    // Get status icon
    const getStatusIcon = (status) => {
        switch (status) {
            case 'delivered': return '✓';
            case 'shipped': return '→';
            case 'pending': return '⏱';
            default: return '?';
        }
    };

    // Update order status
    const handleStatusUpdate = async (orderId, newStatus) => {
        try {
            const response = await api.put(`/orders/${orderId}/status`, { status: newStatus });
            if (response.data.success) {
                setOrders(orders.map(order =>
                    order.order_id === orderId ? { ...order, status: newStatus } : order
                ));
                alert(`Order #${orderId} status updated to ${newStatus}`);
            } else {
                alert(`Failed: ${response.data.message || 'Unknown error'}`);
            }
        } catch (error) {
            console.error('Error updating order status:', error);
            alert(`Failed to update order status: ${error.response?.data?.message || error.message}`);
        }
    };

    // View order details
    const handleViewDetails = (order) => {
        setSelectedOrder(order);
        setShowDetailsModal(true);
    };

    // Calculate stats
    const stats = {
        total: orders.length,
        pending: orders.filter(o => o.status === 'pending').length,
        shipped: orders.filter(o => o.status === 'shipped').length,
        delivered: orders.filter(o => o.status === 'delivered').length,
        totalRevenue: orders.reduce((sum, o) => sum + o.total_amount, 0)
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

    return (
        <div style={{ fontFamily: 'Fredoka, sans-serif', minHeight: '100vh', background: '#FFF5F5', padding: '40px 20px' }}>
            <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
                {/* Header */}
                <div style={{ marginBottom: '30px' }}>
                    <h1 style={{ fontSize: '36px', fontWeight: 'bold', color: '#E53E3E', marginBottom: '10px' }}>
                        Orders Management
                    </h1>
                    <p style={{ fontSize: '16px', color: '#666' }}>
                        View and manage customer orders, update status, and track deliveries
                    </p>
                </div>

                {/* Stats Cards */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px', marginBottom: '30px' }}>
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
                                <h2 style={{ fontSize: '32px', fontWeight: 'bold' }}>{stats.total}</h2>
                            </div>
                            <ShoppingCart size={36} style={{ opacity: 0.8 }} />
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '14px', position: 'relative', zIndex: 1 }}>
                            <TrendingUp size={16} />
                            <span>All orders</span>
                        </div>
                    </div>

                    {/* Pending */}
                    <div style={{
                        background: 'linear-gradient(135deg, #FF9800, #FFB74D)',
                        padding: '30px',
                        borderRadius: '20px',
                        color: 'white',
                        boxShadow: '0 10px 30px rgba(255, 152, 0, 0.3)',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        position: 'relative',
                        overflow: 'hidden'
                    }}
                        onClick={() => setFilterStatus('pending')}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-5px)';
                            e.currentTarget.style.boxShadow = '0 15px 40px rgba(255, 152, 0, 0.4)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = '0 10px 30px rgba(255, 152, 0, 0.3)';
                        }}
                        title="Click to filter pending orders">
                        <div style={{ position: 'absolute', top: '-20px', right: '-20px', width: '100px', height: '100px', background: 'rgba(255,255,255,0.1)', borderRadius: '50%' }}></div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px', position: 'relative', zIndex: 1 }}>
                            <div>
                                <p style={{ fontSize: '14px', opacity: 0.9, marginBottom: '5px' }}>Pending</p>
                                <h2 style={{ fontSize: '32px', fontWeight: 'bold' }}>{stats.pending}</h2>
                            </div>
                            <Package size={36} style={{ opacity: 0.8 }} />
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '14px', position: 'relative', zIndex: 1 }}>
                            ⏱ <span>Awaiting processing</span>
                        </div>
                    </div>

                    {/* Shipped */}
                    <div style={{
                        background: 'linear-gradient(135deg, #2196F3, #64B5F6)',
                        padding: '30px',
                        borderRadius: '20px',
                        color: 'white',
                        boxShadow: '0 10px 30px rgba(33, 150, 243, 0.3)',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        position: 'relative',
                        overflow: 'hidden'
                    }}
                        onClick={() => setFilterStatus('shipped')}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-5px)';
                            e.currentTarget.style.boxShadow = '0 15px 40px rgba(33, 150, 243, 0.4)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = '0 10px 30px rgba(33, 150, 243, 0.3)';
                        }}
                        title="Click to filter shipped orders">
                        <div style={{ position: 'absolute', top: '-20px', right: '-20px', width: '100px', height: '100px', background: 'rgba(255,255,255,0.1)', borderRadius: '50%' }}></div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px', position: 'relative', zIndex: 1 }}>
                            <div>
                                <p style={{ fontSize: '14px', opacity: 0.9, marginBottom: '5px' }}>Shipped</p>
                                <h2 style={{ fontSize: '32px', fontWeight: 'bold' }}>{stats.shipped}</h2>
                            </div>
                            <Truck size={36} style={{ opacity: 0.8 }} />
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '14px', position: 'relative', zIndex: 1 }}>
                            → <span>In transit</span>
                        </div>
                    </div>

                    {/* Delivered */}
                    <div style={{
                        background: 'linear-gradient(135deg, #4CAF50, #81C784)',
                        padding: '30px',
                        borderRadius: '20px',
                        color: 'white',
                        boxShadow: '0 10px 30px rgba(76, 175, 80, 0.3)',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        position: 'relative',
                        overflow: 'hidden'
                    }}
                        onClick={() => setFilterStatus('delivered')}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-5px)';
                            e.currentTarget.style.boxShadow = '0 15px 40px rgba(76, 175, 80, 0.4)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = '0 10px 30px rgba(76, 175, 80, 0.3)';
                        }}
                        title="Click to filter delivered orders">
                        <div style={{ position: 'absolute', top: '-20px', right: '-20px', width: '100px', height: '100px', background: 'rgba(255,255,255,0.1)', borderRadius: '50%' }}></div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px', position: 'relative', zIndex: 1 }}>
                            <div>
                                <p style={{ fontSize: '14px', opacity: 0.9, marginBottom: '5px' }}>Delivered</p>
                                <h2 style={{ fontSize: '32px', fontWeight: 'bold' }}>{stats.delivered}</h2>
                            </div>
                            <CheckCircle size={36} style={{ opacity: 0.8 }} />
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '14px', position: 'relative', zIndex: 1 }}>
                            ✓ <span>Completed</span>
                        </div>
                    </div>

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
                                <h2 style={{ fontSize: '32px', fontWeight: 'bold' }}>${stats.totalRevenue.toFixed(2)}</h2>
                            </div>
                            <DollarSign size={36} style={{ opacity: 0.8 }} />
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '14px', position: 'relative', zIndex: 1 }}>
                            <TrendingUp size={16} />
                            <span>From all orders</span>
                        </div>
                    </div>
                </div>


                {/* Filters */}
                <div style={{ background: 'white', padding: '25px', borderRadius: '20px', boxShadow: '0 5px 20px rgba(0,0,0,0.1)', marginBottom: '30px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
                        {/* Search */}
                        <div style={{ position: 'relative' }}>
                            <Search size={20} color="#999" style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)' }} />
                            <input
                                type="text"
                                placeholder="Search by Order ID, Customer..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                style={{
                                    width: '100%',
                                    padding: '12px 12px 12px 45px',
                                    fontSize: '16px',
                                    border: '2px solid #FFE5E5',
                                    borderRadius: '50px',
                                    outline: 'none',
                                    fontFamily: 'Fredoka, sans-serif'
                                }}
                            />
                        </div>

                        {/* Status Filter */}
                        <select
                            value={filterStatus}
                            onChange={(e) => setFilterStatus(e.target.value)}
                            style={{
                                padding: '12px 20px',
                                fontSize: '16px',
                                border: '2px solid #FFE5E5',
                                borderRadius: '50px',
                                outline: 'none',
                                fontFamily: 'Fredoka, sans-serif',
                                cursor: 'pointer',
                                background: 'white'
                            }}>
                            <option value="all">All Status</option>
                            <option value="pending">Pending</option>
                            <option value="shipped">Shipped</option>
                            <option value="delivered">Delivered</option>
                        </select>
                    </div>
                </div>

                {/* Orders Table */}
                <div style={{ background: 'white', borderRadius: '20px', boxShadow: '0 5px 20px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead>
                                <tr style={{ background: 'linear-gradient(135deg, #E53E3E, #FF6B47)', color: 'white' }}>
                                    <th style={{ padding: '20px', textAlign: 'left', fontSize: '16px', fontWeight: 'bold' }}>Order ID</th>
                                    <th style={{ padding: '20px', textAlign: 'left', fontSize: '16px', fontWeight: 'bold' }}>Customer</th>
                                    <th style={{ padding: '20px', textAlign: 'left', fontSize: '16px', fontWeight: 'bold' }}>Date</th>
                                    <th style={{ padding: '20px', textAlign: 'left', fontSize: '16px', fontWeight: 'bold' }}>Items</th>
                                    <th style={{ padding: '20px', textAlign: 'left', fontSize: '16px', fontWeight: 'bold' }}>Total</th>
                                    <th style={{ padding: '20px', textAlign: 'left', fontSize: '16px', fontWeight: 'bold' }}>Status</th>
                                    <th style={{ padding: '20px', textAlign: 'center', fontSize: '16px', fontWeight: 'bold' }}>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredOrders.length === 0 ? (
                                    <tr>
                                        <td colSpan="7" style={{ padding: '60px', textAlign: 'center' }}>
                                            <Package size={60} color="#E53E3E" style={{ marginBottom: '20px' }} />
                                            <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#333', marginBottom: '10px' }}>
                                                No orders found
                                            </div>
                                            <div style={{ fontSize: '16px', color: '#666' }}>
                                                Try adjusting your search or filters
                                            </div>
                                        </td>
                                    </tr>
                                ) : (
                                    filteredOrders.map((order, index) => (
                                        <tr key={order.order_id} style={{
                                            background: index % 2 === 0 ? '#FFF9F0' : 'white',
                                            transition: 'all 0.3s'
                                        }}
                                            onMouseEnter={(e) => e.currentTarget.style.background = '#FFE8CC'}
                                            onMouseLeave={(e) => e.currentTarget.style.background = index % 2 === 0 ? '#FFF9F0' : 'white'}>
                                            <td style={{ padding: '20px', fontSize: '16px', fontWeight: 'bold', color: '#E53E3E' }}>
                                                #{order.order_id}
                                            </td>
                                            <td style={{ padding: '20px' }}>
                                                <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#333', marginBottom: '4px' }}>
                                                    {order.customer_name}
                                                </div>
                                                <div style={{ fontSize: '14px', color: '#666' }}>
                                                    {order.customer_email}
                                                </div>
                                            </td>
                                            <td style={{ padding: '20px', fontSize: '14px', color: '#666' }}>
                                                {new Date(order.created_at).toLocaleDateString('en-US', {
                                                    month: 'short',
                                                    day: 'numeric',
                                                    year: 'numeric',
                                                    hour: '2-digit',
                                                    minute: '2-digit'
                                                })}
                                            </td>
                                            <td style={{ padding: '20px', fontSize: '16px', fontWeight: 'bold', color: '#333' }}>
                                                {order.items.length} item{order.items.length > 1 ? 's' : ''}
                                            </td>
                                            <td style={{ padding: '20px', fontSize: '18px', fontWeight: 'bold', color: '#38A169' }}>
                                                ${order.total_amount.toFixed(2)}
                                            </td>
                                            <td style={{ padding: '20px' }}>
                                                <select
                                                    value={order.status}
                                                    onChange={(e) => handleStatusUpdate(order.order_id, e.target.value)}
                                                    style={{
                                                        padding: '8px 12px',
                                                        fontSize: '14px',
                                                        fontWeight: 'bold',
                                                        color: 'white',
                                                        background: getStatusColor(order.status),
                                                        border: 'none',
                                                        borderRadius: '20px',
                                                        cursor: 'pointer',
                                                        outline: 'none',
                                                        fontFamily: 'Fredoka, sans-serif'
                                                    }}>
                                                    <option value="pending">Pending</option>
                                                    <option value="shipped">Shipped</option>
                                                    <option value="delivered">Delivered</option>
                                                </select>
                                            </td>
                                            <td style={{ padding: '20px', textAlign: 'center' }}>
                                                <button
                                                    onClick={() => handleViewDetails(order)}
                                                    style={{
                                                        padding: '10px 20px',
                                                        background: '#3182CE',
                                                        color: 'white',
                                                        border: 'none',
                                                        borderRadius: '10px',
                                                        cursor: 'pointer',
                                                        display: 'inline-flex',
                                                        alignItems: 'center',
                                                        gap: '8px',
                                                        fontSize: '14px',
                                                        fontWeight: 'bold',
                                                        transition: 'all 0.3s'
                                                    }}
                                                    onMouseEnter={(e) => e.currentTarget.style.background = '#2C5282'}
                                                    onMouseLeave={(e) => e.currentTarget.style.background = '#3182CE'}>
                                                    <Eye size={16} />
                                                    View Details
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>


                {/* Order Details Modal */}
                {showDetailsModal && selectedOrder && (
                    <div style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: 'rgba(0,0,0,0.5)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 1000,
                        padding: '20px'
                    }}>
                        <div style={{
                            background: 'white',
                            borderRadius: '25px',
                            padding: '40px',
                            maxWidth: '800px',
                            width: '100%',
                            maxHeight: '90vh',
                            overflowY: 'auto',
                            position: 'relative',
                            boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
                        }}>
                            <button
                                onClick={() => setShowDetailsModal(false)}
                                style={{
                                    position: 'absolute',
                                    top: '20px',
                                    right: '20px',
                                    background: '#FFE5E5',
                                    border: 'none',
                                    borderRadius: '50%',
                                    width: '40px',
                                    height: '40px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    cursor: 'pointer',
                                    transition: 'all 0.3s'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.background = '#E53E3E';
                                    e.currentTarget.querySelector('svg').style.color = 'white';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.background = '#FFE5E5';
                                    e.currentTarget.querySelector('svg').style.color = '#E53E3E';
                                }}>
                                <X size={20} color="#E53E3E" />
                            </button>

                            <h2 style={{ fontSize: '32px', fontWeight: 'bold', color: '#E53E3E', marginBottom: '30px' }}>
                                Order Details #{selectedOrder.order_id}
                            </h2>

                            {/* Customer Info */}
                            <div style={{ background: '#FFF9F0', padding: '25px', borderRadius: '20px', marginBottom: '25px' }}>
                                <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: '#333', marginBottom: '15px' }}>
                                    Customer Information
                                </h3>
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
                                    <div>
                                        <div style={{ fontSize: '14px', color: '#666', marginBottom: '5px' }}>Name</div>
                                        <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#333' }}>{selectedOrder.customer_name}</div>
                                    </div>
                                    <div>
                                        <div style={{ fontSize: '14px', color: '#666', marginBottom: '5px' }}>Email</div>
                                        <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#333' }}>{selectedOrder.customer_email}</div>
                                    </div>
                                    <div>
                                        <div style={{ fontSize: '14px', color: '#666', marginBottom: '5px' }}>Order Date</div>
                                        <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#333' }}>
                                            {new Date(selectedOrder.created_at).toLocaleDateString('en-US', {
                                                month: 'long',
                                                day: 'numeric',
                                                year: 'numeric'
                                            })}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Shipping Address */}
                            <div style={{ background: '#FFF9F0', padding: '25px', borderRadius: '20px', marginBottom: '25px' }}>
                                <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: '#333', marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <Truck size={24} color="#E53E3E" />
                                    Shipping Address
                                </h3>
                                <div style={{ fontSize: '16px', color: '#666', lineHeight: '1.6' }}>
                                    {selectedOrder.shipping_address}
                                </div>
                            </div>

                            {/* Order Items */}
                            <div style={{ marginBottom: '25px' }}>
                                <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: '#333', marginBottom: '15px' }}>
                                    Order Items
                                </h3>
                                <div style={{ border: '2px solid #FFE5E5', borderRadius: '15px', overflow: 'hidden' }}>
                                    {selectedOrder.items.map((item, index) => (
                                        <div key={index} style={{
                                            padding: '20px',
                                            background: index % 2 === 0 ? 'white' : '#FFF9F0',
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center'
                                        }}>
                                            <div>
                                                <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#333', marginBottom: '5px' }}>
                                                    {item.toy_name}
                                                </div>
                                                <div style={{ fontSize: '14px', color: '#666' }}>
                                                    Quantity: {item.quantity} × ${item.price_at_purchase.toFixed(2)}
                                                </div>
                                            </div>
                                            <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#38A169' }}>
                                                ${(item.quantity * item.price_at_purchase).toFixed(2)}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>


                            {/* Order Summary */}
                            <div style={{ background: 'linear-gradient(135deg, #E53E3E, #FF6B47)', padding: '25px', borderRadius: '20px', color: 'white' }}>
                                <h3 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '20px' }}>
                                    Order Summary
                                </h3>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '16px' }}>
                                        <span>Subtotal:</span>
                                        <span style={{ fontWeight: 'bold' }}>${selectedOrder.subtotal.toFixed(2)}</span>
                                    </div>
                                    {selectedOrder.promo_discount > 0 && (
                                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '16px' }}>
                                            <span>Promo Discount ({selectedOrder.promo_code_used}):</span>
                                            <span style={{ fontWeight: 'bold' }}>-${selectedOrder.promo_discount.toFixed(2)}</span>
                                        </div>
                                    )}
                                    {selectedOrder.loyalty_discount > 0 && (
                                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '16px' }}>
                                            <span>Loyalty Discount:</span>
                                            <span style={{ fontWeight: 'bold' }}>-${selectedOrder.loyalty_discount.toFixed(2)}</span>
                                        </div>
                                    )}
                                    <div style={{ height: '2px', background: 'rgba(255,255,255,0.3)', margin: '8px 0' }} />
                                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '20px', fontWeight: 'bold' }}>
                                        <span>Total:</span>
                                        <span>${selectedOrder.total_amount.toFixed(2)}</span>
                                    </div>
                                    {selectedOrder.loyalty_points_earned > 0 && (
                                        <div style={{ marginTop: '10px', padding: '12px', background: 'rgba(255,255,255,0.2)', borderRadius: '10px', fontSize: '14px', textAlign: 'center' }}>
                                            ⭐ Customer earned {selectedOrder.loyalty_points_earned} loyalty points
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Status Update */}
                            <div style={{ marginTop: '25px', padding: '20px', background: '#FFF9F0', borderRadius: '15px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                    <div>
                                        <div style={{ fontSize: '14px', color: '#666', marginBottom: '5px' }}>Current Status</div>
                                        <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#333', textTransform: 'capitalize' }}>
                                            {getStatusIcon(selectedOrder.status)} {selectedOrder.status}
                                        </div>
                                    </div>
                                    <select
                                        value={selectedOrder.status}
                                        onChange={(e) => {
                                            handleStatusUpdate(selectedOrder.order_id, e.target.value);
                                            setSelectedOrder({ ...selectedOrder, status: e.target.value });
                                        }}
                                        style={{
                                            padding: '12px 20px',
                                            fontSize: '16px',
                                            fontWeight: 'bold',
                                            color: 'white',
                                            background: getStatusColor(selectedOrder.status),
                                            border: 'none',
                                            borderRadius: '50px',
                                            cursor: 'pointer',
                                            outline: 'none',
                                            fontFamily: 'Fredoka, sans-serif'
                                        }}>
                                        <option value="pending">Pending</option>
                                        <option value="shipped">Shipped</option>
                                        <option value="delivered">Delivered</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Orders;
