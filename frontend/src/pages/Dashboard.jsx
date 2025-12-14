import { Award, Heart, MapPin, Package, ShoppingCart, Star, TrendingUp, User } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { loyaltyAPI, orderAPI } from '../services/api';

const Dashboard = () => {
    const navigate = useNavigate();
    const { user } = useAuth();
    const [stats, setStats] = useState({
        totalOrders: 0,
        loyaltyPoints: 0,
        wishlistItems: 0,
        savedAddresses: 1
    });
    const [recentOrders, setRecentOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            // Fetch orders
            const ordersResponse = await orderAPI.getOrders();
            console.log('Orders response:', ordersResponse.data);
            // Backend returns: { success: true, data: [...] } or { success: true, data: { orders: [...] } }
            let orders = [];
            if (ordersResponse.data.data) {
                orders = Array.isArray(ordersResponse.data.data)
                    ? ordersResponse.data.data
                    : (ordersResponse.data.data.orders || []);
            }
            setRecentOrders(orders.slice(0, 3)); // Get 3 most recent

            // Fetch loyalty points
            try {
                const loyaltyResponse = await loyaltyAPI.getPoints();
                console.log('Loyalty response:', loyaltyResponse.data);
                const points = loyaltyResponse.data.data?.total_points || loyaltyResponse.data.data?.points || 0;
                setStats(prev => ({
                    ...prev,
                    totalOrders: orders.length,
                    loyaltyPoints: points
                }));
            } catch (err) {
                console.error('Loyalty fetch error:', err);
                setStats(prev => ({ ...prev, totalOrders: orders.length }));
            }
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
            // Set empty data on error
            setRecentOrders([]);
            setStats(prev => ({ ...prev, totalOrders: 0 }));
        } finally {
            setLoading(false);
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'delivered': return '#48BB78';
            case 'shipped': return '#3182CE';
            case 'pending': return '#DD6B20';
            default: return '#718096';
        }
    };

    const getStatusBg = (status) => {
        switch (status) {
            case 'delivered': return 'rgba(72, 187, 120, 0.1)';
            case 'shipped': return 'rgba(49, 130, 206, 0.1)';
            case 'pending': return 'rgba(221, 107, 32, 0.1)';
            default: return 'rgba(113, 128, 150, 0.1)';
        }
    };

    const recommendedProducts = [
        { id: 1, name: 'Wooden Puzzle Set', price: 29.99, image: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=200&h=200&fit=crop' },
        { id: 2, name: 'Plush Teddy Bear', price: 19.99, image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&h=200&fit=crop' },
        { id: 3, name: 'Building Blocks', price: 34.99, image: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=200&h=200&fit=crop' },
        { id: 4, name: 'Art Supply Kit', price: 24.99, image: 'https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=200&h=200&fit=crop' }
    ];

    return (
        <div style={{
            fontFamily: 'Fredoka, sans-serif',
            minHeight: '100vh',
            background: '#FFF9F0',
            padding: '40px 20px'
        }}>
            <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
                {/* Welcome Section */}
                <div style={{ marginBottom: '40px' }}>
                    <h1 style={{ fontSize: '42px', fontWeight: 'bold', color: '#2D3748', marginBottom: '10px' }}>
                        Welcome back, {user?.name || 'Customer'}! 👋
                    </h1>
                    <p style={{ fontSize: '18px', color: '#666' }}>
                        Here's what's happening with your account today
                    </p>

                    {/* Quick Action Buttons */}
                    <div style={{ display: 'flex', gap: '16px', marginTop: '24px', flexWrap: 'wrap' }}>
                        <button
                            onClick={() => navigate('/products')}
                            style={{
                                background: 'linear-gradient(135deg, #E53E3E, #FF6B47)',
                                color: 'white',
                                border: 'none',
                                padding: '16px 32px',
                                borderRadius: '50px',
                                fontSize: '16px',
                                fontWeight: 'bold',
                                cursor: 'pointer',
                                transition: 'all 0.3s',
                                boxShadow: '0 6px 0px #C53030',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px'
                            }}
                            onMouseEnter={(e) => {
                                e.target.style.transform = 'translateY(-4px)';
                                e.target.style.boxShadow = '0 10px 0px #C53030';
                            }}
                            onMouseLeave={(e) => {
                                e.target.style.transform = 'translateY(0)';
                                e.target.style.boxShadow = '0 6px 0px #C53030';
                            }}
                        >
                            <ShoppingCart size={20} />
                            Browse Products
                        </button>

                        <button
                            onClick={() => navigate('/orders')}
                            style={{
                                background: 'white',
                                color: '#E53E3E',
                                border: '3px solid #E53E3E',
                                padding: '16px 32px',
                                borderRadius: '50px',
                                fontSize: '16px',
                                fontWeight: 'bold',
                                cursor: 'pointer',
                                transition: 'all 0.3s',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px'
                            }}
                            onMouseEnter={(e) => {
                                e.target.style.background = '#E53E3E';
                                e.target.style.color = 'white';
                                e.target.style.transform = 'translateY(-2px)';
                            }}
                            onMouseLeave={(e) => {
                                e.target.style.background = 'white';
                                e.target.style.color = '#E53E3E';
                                e.target.style.transform = 'translateY(0)';
                            }}
                        >
                            <Package size={20} />
                            View Orders
                        </button>

                        <button
                            onClick={() => navigate('/profile')}
                            style={{
                                background: 'white',
                                color: '#E53E3E',
                                border: '3px solid #E53E3E',
                                padding: '16px 32px',
                                borderRadius: '50px',
                                fontSize: '16px',
                                fontWeight: 'bold',
                                cursor: 'pointer',
                                transition: 'all 0.3s',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px'
                            }}
                            onMouseEnter={(e) => {
                                e.target.style.background = '#E53E3E';
                                e.target.style.color = 'white';
                                e.target.style.transform = 'translateY(-2px)';
                            }}
                            onMouseLeave={(e) => {
                                e.target.style.background = 'white';
                                e.target.style.color = '#E53E3E';
                                e.target.style.transform = 'translateY(0)';
                            }}
                        >
                            <User size={20} />
                            Edit Profile
                        </button>
                    </div>
                </div>

                {/* Stats Cards */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '24px',
                    marginBottom: '40px'
                }}>

                    {/* Total Orders Card */}
                    <div style={{
                        background: 'white',
                        borderRadius: '25px',
                        padding: '30px',
                        boxShadow: '0 8px 0px rgba(0, 0, 0, 0.08)',
                        transition: 'all 0.3s ease',
                        cursor: 'pointer',
                        border: '4px solid #FFF9F0'
                    }}
                        onClick={() => navigate('/orders')}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-8px)';
                            e.currentTarget.style.boxShadow = '0 16px 0px rgba(0, 0, 0, 0.12)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = '0 8px 0px rgba(0, 0, 0, 0.08)';
                        }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '15px' }}>
                            <div style={{
                                width: '60px',
                                height: '60px',
                                background: 'linear-gradient(135deg, #E53E3E, #FF6B47)',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                boxShadow: '0 8px 20px rgba(229, 62, 62, 0.3)'
                            }}>
                                <Package size={28} color="white" />
                            </div>
                        </div>
                        <div style={{ fontSize: '36px', fontWeight: 'bold', color: '#2D3748', marginBottom: '5px' }}>
                            {stats.totalOrders}
                        </div>
                        <div style={{ fontSize: '16px', color: '#666', fontWeight: '500' }}>
                            Total Orders
                        </div>
                    </div>

                    {/* Loyalty Points Card */}
                    <div style={{
                        background: 'white',
                        borderRadius: '25px',
                        padding: '30px',
                        boxShadow: '0 8px 0px rgba(0, 0, 0, 0.08)',
                        transition: 'all 0.3s ease',
                        cursor: 'pointer',
                        border: '4px solid #FFF9F0'
                    }}
                        onClick={() => navigate('/loyalty')}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-8px)';
                            e.currentTarget.style.boxShadow = '0 16px 0px rgba(0, 0, 0, 0.12)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = '0 8px 0px rgba(0, 0, 0, 0.08)';
                        }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '15px' }}>
                            <div style={{
                                width: '60px',
                                height: '60px',
                                background: 'linear-gradient(135deg, #FFD93D, #FFC107)',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                boxShadow: '0 8px 20px rgba(255, 217, 61, 0.3)'
                            }}>
                                <Award size={28} color="white" />
                            </div>
                        </div>
                        <div style={{ fontSize: '36px', fontWeight: 'bold', color: '#2D3748', marginBottom: '5px' }}>
                            {stats.loyaltyPoints}
                        </div>
                        <div style={{ fontSize: '16px', color: '#666', fontWeight: '500' }}>
                            Loyalty Points
                        </div>
                    </div>

                    {/* Wishlist Card */}
                    <div style={{
                        background: 'white',
                        borderRadius: '25px',
                        padding: '30px',
                        boxShadow: '0 8px 0px rgba(0, 0, 0, 0.08)',
                        transition: 'all 0.3s ease',
                        cursor: 'pointer',
                        border: '4px solid #FFF9F0'
                    }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-8px)';
                            e.currentTarget.style.boxShadow = '0 16px 0px rgba(0, 0, 0, 0.12)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = '0 8px 0px rgba(0, 0, 0, 0.08)';
                        }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '15px' }}>
                            <div style={{
                                width: '60px',
                                height: '60px',
                                background: 'linear-gradient(135deg, #805AD5, #B794F6)',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                boxShadow: '0 8px 20px rgba(128, 90, 213, 0.3)'
                            }}>
                                <Heart size={28} color="white" />
                            </div>
                        </div>
                        <div style={{ fontSize: '36px', fontWeight: 'bold', color: '#2D3748', marginBottom: '5px' }}>
                            {stats.wishlistItems}
                        </div>
                        <div style={{ fontSize: '16px', color: '#666', fontWeight: '500' }}>
                            Wishlist Items
                        </div>
                    </div>

                    {/* Saved Addresses Card */}
                    <div style={{
                        background: 'white',
                        borderRadius: '25px',
                        padding: '30px',
                        boxShadow: '0 8px 0px rgba(0, 0, 0, 0.08)',
                        transition: 'all 0.3s ease',
                        cursor: 'pointer',
                        border: '4px solid #FFF9F0'
                    }}
                        onClick={() => navigate('/profile')}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-8px)';
                            e.currentTarget.style.boxShadow = '0 16px 0px rgba(0, 0, 0, 0.12)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = '0 8px 0px rgba(0, 0, 0, 0.08)';
                        }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '15px' }}>
                            <div style={{
                                width: '60px',
                                height: '60px',
                                background: 'linear-gradient(135deg, #38A169, #68D391)',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                boxShadow: '0 8px 20px rgba(56, 161, 105, 0.3)'
                            }}>
                                <MapPin size={28} color="white" />
                            </div>
                        </div>
                        <div style={{ fontSize: '36px', fontWeight: 'bold', color: '#2D3748', marginBottom: '5px' }}>
                            {stats.savedAddresses}
                        </div>
                        <div style={{ fontSize: '16px', color: '#666', fontWeight: '500' }}>
                            Saved Addresses
                        </div>
                    </div>
                </div>

                {/* Recent Orders Section */}
                <div style={{
                    background: 'white',
                    borderRadius: '25px',
                    padding: '40px',
                    boxShadow: '0 8px 0px rgba(0, 0, 0, 0.08)',
                    marginBottom: '40px',
                    border: '4px solid #FFF9F0'
                }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
                        <h2 style={{ fontSize: '28px', fontWeight: 'bold', color: '#2D3748' }}>
                            Recent Orders
                        </h2>
                        <button
                            onClick={() => navigate('/orders')}
                            style={{
                                background: 'linear-gradient(135deg, #E53E3E, #FF6B47)',
                                color: 'white',
                                border: 'none',
                                padding: '12px 24px',
                                borderRadius: '50px',
                                fontSize: '14px',
                                fontWeight: 'bold',
                                cursor: 'pointer',
                                transition: 'all 0.3s',
                                boxShadow: '0 4px 0px #C53030'
                            }}
                            onMouseEnter={(e) => {
                                e.target.style.transform = 'translateY(-2px)';
                                e.target.style.boxShadow = '0 6px 0px #C53030';
                            }}
                            onMouseLeave={(e) => {
                                e.target.style.transform = 'translateY(0)';
                                e.target.style.boxShadow = '0 4px 0px #C53030';
                            }}
                        >
                            View All
                        </button>
                    </div>

                    {loading ? (
                        <div style={{ textAlign: 'center', padding: '40px', color: '#999' }}>
                            Loading orders...
                        </div>
                    ) : recentOrders.length === 0 ? (
                        <div style={{ textAlign: 'center', padding: '60px 20px' }}>
                            <Package size={80} color="#E5E7EB" style={{ marginBottom: '20px' }} />
                            <h3 style={{ fontSize: '24px', fontWeight: 'bold', color: '#2D3748', marginBottom: '10px' }}>
                                No Orders Yet
                            </h3>
                            <p style={{ fontSize: '16px', color: '#666', marginBottom: '20px' }}>
                                Start shopping to see your orders here!
                            </p>
                            <button
                                onClick={() => navigate('/products')}
                                style={{
                                    background: 'linear-gradient(135deg, #E53E3E, #FF6B47)',
                                    color: 'white',
                                    border: 'none',
                                    padding: '14px 32px',
                                    borderRadius: '50px',
                                    fontSize: '16px',
                                    fontWeight: 'bold',
                                    cursor: 'pointer',
                                    boxShadow: '0 6px 0px #C53030'
                                }}
                            >
                                Browse Products
                            </button>
                        </div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            {recentOrders.map((order) => (
                                <div
                                    key={order.order_id}
                                    style={{
                                        background: '#FFF9F0',
                                        borderRadius: '20px',
                                        padding: '24px',
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        transition: 'all 0.3s',
                                        cursor: 'pointer'
                                    }}
                                    onClick={() => navigate(`/orders/${order.order_id}`)}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.transform = 'translateX(8px)';
                                        e.currentTarget.style.background = '#FFE8CC';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.transform = 'translateX(0)';
                                        e.currentTarget.style.background = '#FFF9F0';
                                    }}
                                >
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                                        <div style={{
                                            width: '50px',
                                            height: '50px',
                                            background: 'linear-gradient(135deg, #E53E3E, #FF6B47)',
                                            borderRadius: '15px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center'
                                        }}>
                                            <Package size={24} color="white" />
                                        </div>
                                        <div>
                                            <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#2D3748', marginBottom: '4px' }}>
                                                Order #{order.order_id}
                                            </div>
                                            <div style={{ fontSize: '14px', color: '#666' }}>
                                                {new Date(order.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                                            </div>
                                        </div>
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                                        <div style={{
                                            padding: '8px 16px',
                                            borderRadius: '50px',
                                            background: getStatusBg(order.status),
                                            color: getStatusColor(order.status),
                                            fontSize: '14px',
                                            fontWeight: 'bold',
                                            textTransform: 'capitalize'
                                        }}>
                                            {order.status}
                                        </div>
                                        <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#E53E3E' }}>
                                            ${order.total_amount?.toFixed(2)}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Recommended Products Section */}
                <div style={{
                    background: 'white',
                    borderRadius: '25px',
                    padding: '40px',
                    boxShadow: '0 8px 0px rgba(0, 0, 0, 0.08)',
                    border: '4px solid #FFF9F0'
                }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
                        <h2 style={{ fontSize: '28px', fontWeight: 'bold', color: '#2D3748' }}>
                            Recommended for You
                        </h2>
                        <button
                            onClick={() => navigate('/products')}
                            style={{
                                background: 'transparent',
                                color: '#E53E3E',
                                border: '2px solid #E53E3E',
                                padding: '12px 24px',
                                borderRadius: '50px',
                                fontSize: '14px',
                                fontWeight: 'bold',
                                cursor: 'pointer',
                                transition: 'all 0.3s'
                            }}
                            onMouseEnter={(e) => {
                                e.target.style.background = '#E53E3E';
                                e.target.style.color = 'white';
                            }}
                            onMouseLeave={(e) => {
                                e.target.style.background = 'transparent';
                                e.target.style.color = '#E53E3E';
                            }}
                        >
                            View More
                        </button>
                    </div>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                        gap: '24px'
                    }}>
                        {recommendedProducts.map((product) => (
                            <div
                                key={product.id}
                                style={{
                                    background: '#FFF9F0',
                                    borderRadius: '20px',
                                    overflow: 'hidden',
                                    transition: 'all 0.3s',
                                    cursor: 'pointer',
                                    border: '3px solid transparent'
                                }}
                                onClick={() => navigate(`/products/${product.id}`)}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = 'translateY(-8px) rotate(-1deg)';
                                    e.currentTarget.style.borderColor = '#E53E3E';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = 'translateY(0) rotate(0deg)';
                                    e.currentTarget.style.borderColor = 'transparent';
                                }}
                            >
                                <div style={{
                                    width: '100%',
                                    height: '180px',
                                    overflow: 'hidden',
                                    background: 'white'
                                }}>
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        style={{
                                            width: '100%',
                                            height: '100%',
                                            objectFit: 'cover'
                                        }}
                                    />
                                </div>
                                <div style={{ padding: '16px' }}>
                                    <h3 style={{ fontSize: '16px', fontWeight: 'bold', color: '#2D3748', marginBottom: '8px' }}>
                                        {product.name}
                                    </h3>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '12px' }}>
                                        {[1, 2, 3, 4, 5].map((star) => (
                                            <Star key={star} size={14} fill="#FFD700" color="#FFD700" />
                                        ))}
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#E53E3E' }}>
                                            ${product.price}
                                        </div>
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                // Add to cart logic
                                            }}
                                            style={{
                                                background: 'linear-gradient(135deg, #E53E3E, #FF6B47)',
                                                color: 'white',
                                                border: 'none',
                                                padding: '8px 16px',
                                                borderRadius: '50px',
                                                fontSize: '12px',
                                                fontWeight: 'bold',
                                                cursor: 'pointer',
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '6px',
                                                boxShadow: '0 4px 0px #C53030'
                                            }}
                                        >
                                            <ShoppingCart size={14} />
                                            Add
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Quick Actions */}
                <div style={{
                    marginTop: '40px',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '20px'
                }}>
                    <button
                        onClick={() => navigate('/products')}
                        style={{
                            background: 'linear-gradient(135deg, #E53E3E, #FF6B47)',
                            color: 'white',
                            border: 'none',
                            padding: '20px',
                            borderRadius: '20px',
                            fontSize: '16px',
                            fontWeight: 'bold',
                            cursor: 'pointer',
                            transition: 'all 0.3s',
                            boxShadow: '0 6px 0px #C53030',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '10px'
                        }}
                        onMouseEnter={(e) => {
                            e.target.style.transform = 'translateY(-4px)';
                            e.target.style.boxShadow = '0 10px 0px #C53030';
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.transform = 'translateY(0)';
                            e.target.style.boxShadow = '0 6px 0px #C53030';
                        }}
                    >
                        <ShoppingCart size={20} />
                        Continue Shopping
                    </button>

                    <button
                        onClick={() => navigate('/loyalty')}
                        style={{
                            background: 'linear-gradient(135deg, #FFD93D, #FFC107)',
                            color: '#2D3748',
                            border: 'none',
                            padding: '20px',
                            borderRadius: '20px',
                            fontSize: '16px',
                            fontWeight: 'bold',
                            cursor: 'pointer',
                            transition: 'all 0.3s',
                            boxShadow: '0 6px 0px #D69E2E',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '10px'
                        }}
                        onMouseEnter={(e) => {
                            e.target.style.transform = 'translateY(-4px)';
                            e.target.style.boxShadow = '0 10px 0px #D69E2E';
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.transform = 'translateY(0)';
                            e.target.style.boxShadow = '0 6px 0px #D69E2E';
                        }}
                    >
                        <TrendingUp size={20} />
                        View Rewards
                    </button>

                    <button
                        onClick={() => navigate('/profile')}
                        style={{
                            background: 'white',
                            color: '#2D3748',
                            border: '3px solid #E53E3E',
                            padding: '20px',
                            borderRadius: '20px',
                            fontSize: '16px',
                            fontWeight: 'bold',
                            cursor: 'pointer',
                            transition: 'all 0.3s',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '10px'
                        }}
                        onMouseEnter={(e) => {
                            e.target.style.background = '#E53E3E';
                            e.target.style.color = 'white';
                            e.target.style.transform = 'translateY(-4px)';
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.background = 'white';
                            e.target.style.color = '#2D3748';
                            e.target.style.transform = 'translateY(0)';
                        }}
                    >
                        <User size={20} />
                        Edit Profile
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
