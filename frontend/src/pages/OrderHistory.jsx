import { ChevronRight, Package } from 'lucide-react';

const OrderHistory = () => {
    // Mock order data
    const orders = [
        {
            id: 'ORD-001',
            date: '2025-12-10',
            total: 299.99,
            status: 'delivered',
            items: 3
        },
        {
            id: 'ORD-002',
            date: '2025-12-08',
            total: 149.50,
            status: 'shipped',
            items: 2
        },
        {
            id: 'ORD-003',
            date: '2025-12-05',
            total: 599.00,
            status: 'pending',
            items: 5
        }
    ];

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

                {orders.length === 0 ? (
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
                                key={order.id}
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
                                            {order.id}
                                        </h3>
                                        <p style={{ fontSize: '14px', color: '#666', marginBottom: '5px' }}>
                                            {order.items} items • {order.date}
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
                                            ${order.total.toFixed(2)}
                                        </p>
                                    </div>
                                    <ChevronRight size={24} color="#E53E3E" />
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default OrderHistory;
