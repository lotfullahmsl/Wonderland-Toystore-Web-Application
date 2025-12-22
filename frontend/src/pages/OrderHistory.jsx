import { ChevronRight, Package } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const OrderHistory = () => {
    const navigate = useNavigate();
    const { isAuthenticated, authLoading } = useAuth();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [showModal, setShowModal] = useState(false);

    useEffect(() => {
        if (!authLoading) {
            if (!isAuthenticated) {
                navigate('/login');
            } else {
                fetchOrders();
            }
        }
    }, [isAuthenticated, authLoading, navigate]);

    const fetchOrders = async () => {
        try {
            const response = await api.get('/orders');
            if (response.data.success) {
                setOrders(response.data.data || []);
            }
        } catch (error) {
            console.error('Error fetching orders:', error);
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

    const getStatusText = (status) => {
        return status.charAt(0).toUpperCase() + status.slice(1);
    };

    return (
        <div style={{ fontFamily: 'Fredoka, sans-serif', minHeight: '100vh', background: '#FFF5F5', padding: '40px 20px' }}>
            <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
                <h1 style={{ fontSize: '36px', fontWeight: 'bold', color: '#E53E3E', marginBottom: '30px', textAlign: 'center' }}>
                    Order History
                </h1>

                {loading ? (
                    <div style={{ textAlign: 'center', padding: '60px' }}>
                        <div style={{ fontSize: '18px', color: '#666' }}>Loading orders...</div>
                    </div>
                ) : orders.length === 0 ? (
                    <div style={{
                        background: 'white',
                        padding: '60px 40px',
                        borderRadius: '25px',
                        textAlign: 'center',
                        boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
                    }}>
                        <Package size={80} color="#E53E3E" style={{ marginBottom: '20px' }} />
                        <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#333', marginBottom: '10px' }}>
                            No Orders Yet
                        </h2>
                        <p style={{ fontSize: '16px', color: '#666' }}>
                            Start shopping to see your orders here!
                        </p>
                    </div>
                ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        {orders.map((order) => (
                            <div
                                key={order.order_id}
                                onClick={() => {
                                    setSelectedOrder(order);
                                    setShowModal(true);
                                }}
                                style={{
                                    background: 'white',
                                    padding: '30px',
                                    borderRadius: '20px',
                                    boxShadow: '0 5px 20px rgba(0,0,0,0.1)',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    transition: 'transform 0.2s, box-shadow 0.2s',
                                    cursor: 'pointer'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = 'translateY(-3px)';
                                    e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
                                }}
                            >
                                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                                    <div style={{
                                        width: '60px',
                                        height: '60px',
                                        background: 'linear-gradient(135deg, #E53E3E, #FF6B47)',
                                        borderRadius: '15px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center'
                                    }}>
                                        <Package size={30} color="white" />
                                    </div>
                                    <div>
                                        <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: '#333', marginBottom: '5px' }}>
                                            Order #{order.order_id}
                                        </h3>
                                        <p style={{ fontSize: '14px', color: '#666', marginBottom: '5px' }}>
                                            {order.items?.length || 0} items • {new Date(order.created_at).toLocaleDateString()}
                                        </p>
                                        <span style={{
                                            display: 'inline-block',
                                            padding: '4px 12px',
                                            fontSize: '12px',
                                            fontWeight: 'bold',
                                            color: 'white',
                                            background: getStatusColor(order.status),
                                            borderRadius: '20px'
                                        }}>
                                            {getStatusText(order.status)}
                                        </span>
                                    </div>
                                </div>

                                <div style={{ textAlign: 'right', display: 'flex', alignItems: 'center', gap: '20px' }}>
                                    <div>
                                        <p style={{ fontSize: '14px', color: '#666', marginBottom: '5px' }}>
                                            Total Amount
                                        </p>
                                        <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#E53E3E' }}>
                                            ${order.total_amount.toFixed(2)}
                                        </p>
                                    </div>
                                    <ChevronRight size={24} color="#E53E3E" />
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Order Details Modal */}
            {showModal && selectedOrder && (
                <>
                    <div onClick={() => setShowModal(false)} style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', zIndex: 999, backdropFilter: 'blur(4px)' }} />
                    <div style={{ position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', background: 'white', borderRadius: '25px', padding: '40px', maxWidth: '600px', width: '90%', maxHeight: '90vh', overflowY: 'auto', zIndex: 1000, boxShadow: '0 20px 60px rgba(0,0,0,0.3)', border: '4px solid #FFF9F0' }}>
                        <button onClick={() => setShowModal(false)} style={{ position: 'absolute', top: '16px', right: '16px', background: 'none', border: 'none', cursor: 'pointer', padding: '8px' }}>
                            <span style={{ fontSize: '24px', color: '#718096' }}>×</span>
                        </button>

                        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                            <Package size={60} color="#E53E3E" style={{ marginBottom: '16px' }} />
                            <h3 style={{ fontSize: '28px', fontWeight: 'bold', color: '#2D3748', marginBottom: '12px' }}>
                                Order #{selectedOrder.order_id}
                            </h3>
                            <span style={{ display: 'inline-block', padding: '8px 20px', fontSize: '14px', fontWeight: 'bold', color: 'white', background: getStatusColor(selectedOrder.status), borderRadius: '20px' }}>
                                {getStatusText(selectedOrder.status)}
                            </span>
                        </div>

                        <div style={{ marginBottom: '24px', padding: '20px', background: '#FFF9F0', borderRadius: '15px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                                <span style={{ color: '#718096', fontSize: '14px' }}>Order Date:</span>
                                <span style={{ fontWeight: 'bold', color: '#2D3748' }}>{new Date(selectedOrder.created_at).toLocaleDateString()}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                                <span style={{ color: '#718096', fontSize: '14px' }}>Subtotal:</span>
                                <span style={{ fontWeight: 'bold', color: '#2D3748' }}>${selectedOrder.subtotal?.toFixed(2) || '0.00'}</span>
                            </div>
                            {selectedOrder.promo_discount > 0 && (
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                                    <span style={{ color: '#718096', fontSize: '14px' }}>Promo Discount ({selectedOrder.promo_code_used}):</span>
                                    <span style={{ fontWeight: 'bold', color: '#48BB78' }}>-${selectedOrder.promo_discount.toFixed(2)}</span>
                                </div>
                            )}
                            {selectedOrder.loyalty_discount > 0 && (
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                                    <span style={{ color: '#718096', fontSize: '14px' }}>Loyalty Discount:</span>
                                    <span style={{ fontWeight: 'bold', color: '#48BB78' }}>-${selectedOrder.loyalty_discount.toFixed(2)}</span>
                                </div>
                            )}
                            <div style={{ borderTop: '2px solid #E2E8F0', paddingTop: '12px', marginTop: '12px', display: 'flex', justifyContent: 'space-between' }}>
                                <span style={{ fontSize: '18px', fontWeight: 'bold', color: '#2D3748' }}>Total:</span>
                                <span style={{ fontSize: '24px', fontWeight: 'bold', color: '#E53E3E' }}>${selectedOrder.total_amount.toFixed(2)}</span>
                            </div>
                        </div>

                        <div style={{ marginBottom: '24px' }}>
                            <h4 style={{ fontSize: '18px', fontWeight: 'bold', color: '#2D3748', marginBottom: '12px' }}>Shipping Address</h4>
                            <p style={{ fontSize: '14px', color: '#4A5568', lineHeight: '1.6', padding: '16px', background: '#F7FAFC', borderRadius: '12px' }}>
                                {selectedOrder.shipping_address}
                            </p>
                        </div>

                        <div style={{ marginBottom: '24px' }}>
                            <h4 style={{ fontSize: '18px', fontWeight: 'bold', color: '#2D3748', marginBottom: '12px' }}>Order Items ({selectedOrder.items?.length || 0})</h4>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                {selectedOrder.items?.map((item, index) => (
                                    <div key={index} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', background: '#F7FAFC', borderRadius: '12px' }}>
                                        <div>
                                            <div style={{ fontWeight: 'bold', color: '#2D3748', marginBottom: '4px' }}>{item.toy_name}</div>
                                            <div style={{ fontSize: '14px', color: '#718096' }}>Quantity: {item.quantity}</div>
                                        </div>
                                        <div style={{ textAlign: 'right' }}>
                                            <div style={{ fontWeight: 'bold', color: '#E53E3E' }}>${item.price_at_purchase.toFixed(2)}</div>
                                            <div style={{ fontSize: '12px', color: '#718096' }}>each</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {selectedOrder.loyalty_points_earned > 0 && (
                            <div style={{ padding: '16px', background: 'linear-gradient(135deg, #FFD700, #FFA500)', borderRadius: '15px', textAlign: 'center' }}>
                                <div style={{ fontSize: '14px', color: 'white', marginBottom: '4px' }}>Loyalty Points Earned</div>
                                <div style={{ fontSize: '24px', fontWeight: 'bold', color: 'white' }}>⭐ {selectedOrder.loyalty_points_earned} Points</div>
                            </div>
                        )}
                    </div>
                </>
            )}
        </div>
    );
};

export default OrderHistory;
