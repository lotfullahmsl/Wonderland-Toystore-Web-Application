import { Calendar, Check, Copy, Gift, Percent, ShoppingCart, Tag, TrendingUp, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Promotions = () => {
    const navigate = useNavigate();
    const { isAuthenticated } = useAuth();
    const [activePromos, setActivePromos] = useState([]);
    const [expiredPromos, setExpiredPromos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [copiedCode, setCopiedCode] = useState('');
    const [showApplyModal, setShowApplyModal] = useState(false);
    const [selectedPromo, setSelectedPromo] = useState(null);

    const categories = [
        { id: 'all', name: 'All Categories', icon: '🎁' },
        { id: 1, name: 'Baby Care', icon: '👶' },
        { id: 2, name: 'Toys & Games', icon: '🎮' },
        { id: 3, name: 'Art & Craft', icon: '🎨' },
        { id: 4, name: 'Ride Ons', icon: '🛴' },
        { id: 5, name: 'Furniture', icon: '🪑' },
        { id: 6, name: 'Baby Gear', icon: '🍼' }
    ];

    useEffect(() => {
        fetchPromotions();
    }, []);

    const fetchPromotions = async () => {
        try {
            // Mock data for design
            const mockActivePromos = [
                {
                    promo_id: 1,
                    code: 'SAVE20',
                    discount_percentage: 20,
                    category_id: null,
                    category_name: 'All Categories',
                    expiry_date: '2025-12-31',
                    max_uses: 100,
                    current_uses: 45,
                    description: 'Get 20% off on all toys! Perfect for holiday shopping.',
                    created_at: '2025-12-01'
                },
                {
                    promo_id: 2,
                    code: 'BABY15',
                    discount_percentage: 15,
                    category_id: 1,
                    category_name: 'Baby Care',
                    expiry_date: '2025-12-25',
                    max_uses: 50,
                    current_uses: 28,
                    description: 'Special discount on baby care products.',
                    created_at: '2025-12-05'
                },
                {
                    promo_id: 3,
                    code: 'TOYS10',
                    discount_percentage: 10,
                    category_id: 2,
                    category_name: 'Toys & Games',
                    expiry_date: '2025-12-20',
                    max_uses: 200,
                    current_uses: 156,
                    description: 'Save on amazing toys and games for kids.',
                    created_at: '2025-11-28'
                },
                {
                    promo_id: 4,
                    code: 'ART25',
                    discount_percentage: 25,
                    category_id: 3,
                    category_name: 'Art & Craft',
                    expiry_date: '2025-12-18',
                    max_uses: 75,
                    current_uses: 62,
                    description: 'Huge savings on art and craft supplies!',
                    created_at: '2025-12-08'
                },
                {
                    promo_id: 5,
                    code: 'WELCOME10',
                    discount_percentage: 10,
                    category_id: null,
                    category_name: 'All Categories',
                    expiry_date: '2025-12-30',
                    max_uses: 500,
                    current_uses: 234,
                    description: 'Welcome offer for new customers!',
                    created_at: '2025-12-01'
                },
                {
                    promo_id: 6,
                    code: 'RIDE20',
                    discount_percentage: 20,
                    category_id: 4,
                    category_name: 'Ride Ons',
                    expiry_date: '2025-12-22',
                    max_uses: 30,
                    current_uses: 18,
                    description: 'Special discount on ride-on toys and scooters.',
                    created_at: '2025-12-10'
                }
            ];

            const mockExpiredPromos = [
                {
                    promo_id: 7,
                    code: 'BLACK30',
                    discount_percentage: 30,
                    category_id: null,
                    category_name: 'All Categories',
                    expiry_date: '2025-11-30',
                    max_uses: 1000,
                    current_uses: 1000,
                    description: 'Black Friday mega sale - 30% off everything!',
                    created_at: '2025-11-20'
                },
                {
                    promo_id: 8,
                    code: 'CYBER25',
                    discount_percentage: 25,
                    category_id: 2,
                    category_name: 'Toys & Games',
                    expiry_date: '2025-12-05',
                    max_uses: 500,
                    current_uses: 487,
                    description: 'Cyber Monday special on toys and games.',
                    created_at: '2025-11-25'
                }
            ];

            setActivePromos(mockActivePromos);
            setExpiredPromos(mockExpiredPromos);

            // Uncomment to use real API
            // const response = await promoAPI.getAll();
            // const promos = response.data.data || [];
            // const now = new Date();
            // setActivePromos(promos.filter(p => new Date(p.expiry_date) > now && p.current_uses < p.max_uses));
            // setExpiredPromos(promos.filter(p => new Date(p.expiry_date) <= now || p.current_uses >= p.max_uses));
        } catch (error) {
            console.error('Error fetching promotions:', error);
            setActivePromos([]);
            setExpiredPromos([]);
        } finally {
            setLoading(false);
        }
    };

    const copyToClipboard = (code) => {
        navigator.clipboard.writeText(code);
        setCopiedCode(code);
        setTimeout(() => setCopiedCode(''), 2000);
    };

    const handleApplyNow = (promo) => {
        setSelectedPromo(promo);
        setShowApplyModal(true);
    };

    const applyAndRedirect = () => {
        // Store promo code in localStorage for cart to use
        localStorage.setItem('pendingPromoCode', selectedPromo.code);
        setShowApplyModal(false);
        navigate('/cart');
    };

    const getDaysRemaining = (expiryDate) => {
        const now = new Date();
        const expiry = new Date(expiryDate);
        const diffTime = expiry - now;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays;
    };

    const getUsagePercentage = (currentUses, maxUses) => {
        return (currentUses / maxUses) * 100;
    };

    const filteredPromos = selectedCategory === 'all'
        ? activePromos
        : activePromos.filter(p => p.category_id === selectedCategory || p.category_id === null);

    if (loading) {
        return (
            <div style={{ fontFamily: 'Fredoka, sans-serif', minHeight: '100vh', background: '#FFF9F0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ textAlign: 'center' }}>
                    <div style={{
                        width: '60px',
                        height: '60px',
                        border: '6px solid #FFE5E5',
                        borderTop: '6px solid #E53E3E',
                        borderRadius: '50%',
                        animation: 'spin 1s linear infinite',
                        margin: '0 auto 20px'
                    }} />
                    <p style={{ fontSize: '18px', color: '#4A5568' }}>Loading promotions...</p>
                    <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
                </div>
            </div>
        );
    }

    return (
        <div style={{ fontFamily: 'Fredoka, sans-serif', minHeight: '100vh', background: '#FFF9F0' }}>
            {/* Hero Section */}
            <section style={{
                background: 'linear-gradient(135deg, #E53E3E 0%, #FF6B47 100%)',
                padding: '80px 20px',
                textAlign: 'center',
                color: 'white',
                position: 'relative',
                overflow: 'hidden'
            }}>
                {/* Floating Elements */}
                <div style={{
                    position: 'absolute',
                    top: '20px',
                    left: '10%',
                    fontSize: '60px',
                    opacity: 0.2,
                    animation: 'float 3s ease-in-out infinite'
                }}>🎁</div>
                <div style={{
                    position: 'absolute',
                    bottom: '30px',
                    right: '15%',
                    fontSize: '50px',
                    opacity: 0.2,
                    animation: 'float 4s ease-in-out infinite'
                }}>💝</div>

                <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
                    <div style={{ fontSize: '60px', marginBottom: '16px' }}>🎉</div>
                    <h1 style={{ fontSize: '56px', fontWeight: 'bold', marginBottom: '16px' }}>
                        Special Offers & Promotions
                    </h1>
                    <p style={{ fontSize: '22px', marginBottom: '32px', opacity: 0.95 }}>
                        Save big on your favorite toys with our exclusive promo codes!
                    </p>
                    <div style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '12px',
                        background: 'rgba(255,255,255,0.2)',
                        padding: '16px 32px',
                        borderRadius: '50px',
                        backdropFilter: 'blur(10px)'
                    }}>
                        <TrendingUp size={24} />
                        <span style={{ fontSize: '18px', fontWeight: '600' }}>
                            {activePromos.length} Active Deals Available
                        </span>
                    </div>
                </div>

                <style>{`
                    @keyframes float {
                        0%, 100% { transform: translateY(0px); }
                        50% { transform: translateY(-20px); }
                    }
                `}</style>
            </section>

            {/* Main Content */}
            <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '60px 20px' }}>
                {/* Category Filter */}
                <div style={{ marginBottom: '40px' }}>
                    <h2 style={{ fontSize: '28px', fontWeight: 'bold', color: '#2D3748', marginBottom: '24px', textAlign: 'center' }}>
                        Browse by Category
                    </h2>
                    <div style={{
                        display: 'flex',
                        gap: '12px',
                        flexWrap: 'wrap',
                        justifyContent: 'center'
                    }}>
                        {categories.map((category) => (
                            <button
                                key={category.id}
                                onClick={() => setSelectedCategory(category.id)}
                                style={{
                                    padding: '14px 28px',
                                    borderRadius: '50px',
                                    border: selectedCategory === category.id ? '3px solid #E53E3E' : '3px solid #E2E8F0',
                                    background: selectedCategory === category.id ? '#FFE5E5' : 'white',
                                    color: selectedCategory === category.id ? '#E53E3E' : '#4A5568',
                                    fontSize: '16px',
                                    fontWeight: '600',
                                    cursor: 'pointer',
                                    transition: 'all 0.3s ease',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '8px'
                                }}
                            >
                                <span style={{ fontSize: '20px' }}>{category.icon}</span>
                                {category.name}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Active Promotions Grid */}
                <div style={{ marginBottom: '80px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px' }}>
                        <h2 style={{ fontSize: '32px', fontWeight: 'bold', color: '#2D3748', display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <Gift size={32} color="#E53E3E" />
                            Active Promotions
                        </h2>
                        <div style={{
                            background: 'linear-gradient(135deg, #48BB78, #68D391)',
                            color: 'white',
                            padding: '10px 24px',
                            borderRadius: '50px',
                            fontSize: '16px',
                            fontWeight: 'bold'
                        }}>
                            {filteredPromos.length} Available
                        </div>
                    </div>

                    {filteredPromos.length === 0 ? (
                        <div style={{
                            background: 'white',
                            borderRadius: '25px',
                            padding: '60px',
                            textAlign: 'center',
                            border: '4px solid #FFF9F0',
                            boxShadow: '0 8px 0px rgba(0,0,0,0.08)'
                        }}>
                            <div style={{ fontSize: '80px', marginBottom: '20px' }}>🔍</div>
                            <h3 style={{ fontSize: '24px', fontWeight: 'bold', color: '#2D3748', marginBottom: '12px' }}>
                                No promotions found
                            </h3>
                            <p style={{ fontSize: '16px', color: '#718096' }}>
                                Try selecting a different category or check back later!
                            </p>
                        </div>
                    ) : (
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))',
                            gap: '24px'
                        }}>
                            {filteredPromos.map((promo) => {
                                const daysRemaining = getDaysRemaining(promo.expiry_date);
                                const usagePercent = getUsagePercentage(promo.current_uses, promo.max_uses);
                                const isAlmostFull = usagePercent >= 80;
                                const isExpiringSoon = daysRemaining <= 3;

                                return (
                                    <div
                                        key={promo.promo_id}
                                        style={{
                                            background: 'white',
                                            borderRadius: '25px',
                                            padding: '32px',
                                            border: '4px solid #FFF9F0',
                                            boxShadow: '0 8px 0px rgba(0,0,0,0.08)',
                                            position: 'relative',
                                            transition: 'all 0.3s ease'
                                        }}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.transform = 'translateY(-8px)';
                                            e.currentTarget.style.boxShadow = '0 16px 0px rgba(0,0,0,0.08)';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.transform = 'translateY(0)';
                                            e.currentTarget.style.boxShadow = '0 8px 0px rgba(0,0,0,0.08)';
                                        }}
                                    >
                                        {/* Discount Badge */}
                                        <div style={{
                                            position: 'absolute',
                                            top: '-12px',
                                            right: '24px',
                                            background: 'linear-gradient(135deg, #E53E3E, #FF6B47)',
                                            color: 'white',
                                            padding: '12px 24px',
                                            borderRadius: '50px',
                                            fontSize: '24px',
                                            fontWeight: 'bold',
                                            boxShadow: '0 4px 12px rgba(229,62,62,0.4)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '6px'
                                        }}>
                                            <Percent size={20} />
                                            {promo.discount_percentage}% OFF
                                        </div>

                                        {/* Warning Badges */}
                                        <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
                                            {isExpiringSoon && (
                                                <div style={{
                                                    background: '#FFF5E5',
                                                    color: '#DD6B20',
                                                    padding: '6px 12px',
                                                    borderRadius: '50px',
                                                    fontSize: '12px',
                                                    fontWeight: '600',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: '6px'
                                                }}>
                                                    ⏰ Expires in {daysRemaining} {daysRemaining === 1 ? 'day' : 'days'}
                                                </div>
                                            )}
                                            {isAlmostFull && (
                                                <div style={{
                                                    background: '#FEE',
                                                    color: '#E53E3E',
                                                    padding: '6px 12px',
                                                    borderRadius: '50px',
                                                    fontSize: '12px',
                                                    fontWeight: '600',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: '6px'
                                                }}>
                                                    🔥 Almost Full!
                                                </div>
                                            )}
                                        </div>

                                        {/* Promo Code */}
                                        <div style={{
                                            background: 'linear-gradient(135deg, #FFF9F0, #FFE5E5)',
                                            border: '3px dashed #E53E3E',
                                            borderRadius: '15px',
                                            padding: '20px',
                                            marginBottom: '20px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'space-between'
                                        }}>
                                            <div>
                                                <div style={{ fontSize: '12px', color: '#718096', marginBottom: '4px', fontWeight: '600' }}>
                                                    PROMO CODE
                                                </div>
                                                <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#E53E3E', letterSpacing: '2px' }}>
                                                    {promo.code}
                                                </div>
                                            </div>
                                            <button
                                                onClick={() => copyToClipboard(promo.code)}
                                                style={{
                                                    background: copiedCode === promo.code ? '#48BB78' : '#E53E3E',
                                                    color: 'white',
                                                    border: 'none',
                                                    padding: '12px',
                                                    borderRadius: '12px',
                                                    cursor: 'pointer',
                                                    transition: 'all 0.3s ease',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center'
                                                }}
                                                title="Copy code"
                                            >
                                                {copiedCode === promo.code ? <Check size={20} /> : <Copy size={20} />}
                                            </button>
                                        </div>

                                        {/* Category Badge */}
                                        <div style={{
                                            display: 'inline-flex',
                                            alignItems: 'center',
                                            gap: '8px',
                                            background: '#E6F7EE',
                                            color: '#48BB78',
                                            padding: '8px 16px',
                                            borderRadius: '50px',
                                            fontSize: '14px',
                                            fontWeight: '600',
                                            marginBottom: '16px'
                                        }}>
                                            <Tag size={16} />
                                            {promo.category_name}
                                        </div>

                                        {/* Description */}
                                        <p style={{ fontSize: '15px', color: '#4A5568', lineHeight: '1.6', marginBottom: '20px' }}>
                                            {promo.description}
                                        </p>

                                        {/* Expiry Date */}
                                        <div style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '8px',
                                            fontSize: '14px',
                                            color: '#718096',
                                            marginBottom: '16px'
                                        }}>
                                            <Calendar size={16} />
                                            Valid until {new Date(promo.expiry_date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                                        </div>

                                        {/* Usage Stats */}
                                        <div style={{ marginBottom: '20px' }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                                <span style={{ fontSize: '13px', color: '#718096', fontWeight: '600' }}>
                                                    Usage: {promo.current_uses}/{promo.max_uses}
                                                </span>
                                                <span style={{ fontSize: '13px', color: '#718096', fontWeight: '600' }}>
                                                    {Math.round(usagePercent)}%
                                                </span>
                                            </div>
                                            <div style={{
                                                height: '8px',
                                                background: '#E2E8F0',
                                                borderRadius: '10px',
                                                overflow: 'hidden'
                                            }}>
                                                <div style={{
                                                    height: '100%',
                                                    width: `${usagePercent}%`,
                                                    background: usagePercent >= 80 ? 'linear-gradient(135deg, #E53E3E, #FF6B47)' : 'linear-gradient(135deg, #48BB78, #68D391)',
                                                    transition: 'width 0.3s ease'
                                                }} />
                                            </div>
                                        </div>

                                        {/* Apply Button */}
                                        <button
                                            onClick={() => handleApplyNow(promo)}
                                            style={{
                                                width: '100%',
                                                background: 'linear-gradient(135deg, #E53E3E, #FF6B47)',
                                                color: 'white',
                                                border: 'none',
                                                padding: '16px 32px',
                                                borderRadius: '50px',
                                                fontSize: '16px',
                                                fontWeight: 'bold',
                                                cursor: 'pointer',
                                                boxShadow: '0 6px 0px #C53030',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                gap: '12px',
                                                transition: 'all 0.3s ease'
                                            }}
                                            onMouseEnter={(e) => {
                                                e.target.style.transform = 'translateY(-2px)';
                                                e.target.style.boxShadow = '0 8px 0px #C53030';
                                            }}
                                            onMouseLeave={(e) => {
                                                e.target.style.transform = 'translateY(0)';
                                                e.target.style.boxShadow = '0 6px 0px #C53030';
                                            }}
                                        >
                                            <ShoppingCart size={20} />
                                            Apply Now
                                        </button>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>

                {/* Expired Promotions */}
                {expiredPromos.length > 0 && (
                    <div>
                        <h2 style={{ fontSize: '32px', fontWeight: 'bold', color: '#718096', marginBottom: '32px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <X size={32} />
                            Expired Promotions
                        </h2>
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))',
                            gap: '24px'
                        }}>
                            {expiredPromos.map((promo) => (
                                <div
                                    key={promo.promo_id}
                                    style={{
                                        background: '#F7FAFC',
                                        borderRadius: '25px',
                                        padding: '32px',
                                        border: '4px solid #E2E8F0',
                                        position: 'relative',
                                        opacity: 0.6
                                    }}
                                >
                                    {/* Expired Badge */}
                                    <div style={{
                                        position: 'absolute',
                                        top: '-12px',
                                        right: '24px',
                                        background: '#A0AEC0',
                                        color: 'white',
                                        padding: '12px 24px',
                                        borderRadius: '50px',
                                        fontSize: '16px',
                                        fontWeight: 'bold'
                                    }}>
                                        EXPIRED
                                    </div>

                                    {/* Promo Code */}
                                    <div style={{
                                        background: '#E2E8F0',
                                        border: '3px dashed #A0AEC0',
                                        borderRadius: '15px',
                                        padding: '20px',
                                        marginBottom: '20px'
                                    }}>
                                        <div style={{ fontSize: '12px', color: '#718096', marginBottom: '4px', fontWeight: '600' }}>
                                            PROMO CODE
                                        </div>
                                        <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#A0AEC0', letterSpacing: '2px' }}>
                                            {promo.code}
                                        </div>
                                    </div>

                                    <div style={{
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: '8px',
                                        background: '#E2E8F0',
                                        color: '#718096',
                                        padding: '8px 16px',
                                        borderRadius: '50px',
                                        fontSize: '14px',
                                        fontWeight: '600',
                                        marginBottom: '16px'
                                    }}>
                                        <Percent size={16} />
                                        {promo.discount_percentage}% OFF - {promo.category_name}
                                    </div>

                                    <p style={{ fontSize: '15px', color: '#718096', lineHeight: '1.6', marginBottom: '16px' }}>
                                        {promo.description}
                                    </p>

                                    <div style={{ fontSize: '14px', color: '#A0AEC0', fontWeight: '600' }}>
                                        Expired on {new Date(promo.expiry_date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Apply Modal */}
            {showApplyModal && selectedPromo && (
                <>
                    <div
                        onClick={() => setShowApplyModal(false)}
                        style={{
                            position: 'fixed',
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            background: 'rgba(0,0,0,0.5)',
                            zIndex: 999,
                            backdropFilter: 'blur(4px)'
                        }}
                    />
                    <div style={{
                        position: 'fixed',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        background: 'white',
                        borderRadius: '25px',
                        padding: '40px',
                        maxWidth: '500px',
                        width: '90%',
                        zIndex: 1000,
                        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
                        border: '4px solid #FFF9F0'
                    }}>
                        <button
                            onClick={() => setShowApplyModal(false)}
                            style={{
                                position: 'absolute',
                                top: '16px',
                                right: '16px',
                                background: 'none',
                                border: 'none',
                                cursor: 'pointer',
                                padding: '8px'
                            }}
                        >
                            <X size={24} color="#718096" />
                        </button>

                        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                            <div style={{ fontSize: '60px', marginBottom: '16px' }}>🎉</div>
                            <h3 style={{ fontSize: '28px', fontWeight: 'bold', color: '#2D3748', marginBottom: '12px' }}>
                                Apply Promo Code?
                            </h3>
                            <p style={{ fontSize: '16px', color: '#718096' }}>
                                This code will be applied to your cart
                            </p>
                        </div>

                        <div style={{
                            background: 'linear-gradient(135deg, #FFF9F0, #FFE5E5)',
                            border: '3px dashed #E53E3E',
                            borderRadius: '15px',
                            padding: '24px',
                            marginBottom: '24px',
                            textAlign: 'center'
                        }}>
                            <div style={{ fontSize: '14px', color: '#718096', marginBottom: '8px', fontWeight: '600' }}>
                                PROMO CODE
                            </div>
                            <div style={{ fontSize: '36px', fontWeight: 'bold', color: '#E53E3E', letterSpacing: '2px', marginBottom: '12px' }}>
                                {selectedPromo.code}
                            </div>
                            <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#48BB78' }}>
                                {selectedPromo.discount_percentage}% OFF
                            </div>
                        </div>

                        <div style={{ marginBottom: '32px' }}>
                            <div style={{ fontSize: '14px', color: '#4A5568', marginBottom: '8px' }}>
                                <strong>Category:</strong> {selectedPromo.category_name}
                            </div>
                            <div style={{ fontSize: '14px', color: '#4A5568', marginBottom: '8px' }}>
                                <strong>Valid until:</strong> {new Date(selectedPromo.expiry_date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                            </div>
                            <div style={{ fontSize: '14px', color: '#4A5568' }}>
                                <strong>Description:</strong> {selectedPromo.description}
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '12px' }}>
                            <button
                                onClick={() => setShowApplyModal(false)}
                                style={{
                                    flex: 1,
                                    background: 'white',
                                    color: '#718096',
                                    border: '3px solid #E2E8F0',
                                    padding: '16px 32px',
                                    borderRadius: '50px',
                                    fontSize: '16px',
                                    fontWeight: 'bold',
                                    cursor: 'pointer'
                                }}
                            >
                                Cancel
                            </button>
                            <button
                                onClick={applyAndRedirect}
                                style={{
                                    flex: 2,
                                    background: 'linear-gradient(135deg, #E53E3E, #FF6B47)',
                                    color: 'white',
                                    border: 'none',
                                    padding: '16px 32px',
                                    borderRadius: '50px',
                                    fontSize: '16px',
                                    fontWeight: 'bold',
                                    cursor: 'pointer',
                                    boxShadow: '0 6px 0px #C53030',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '12px'
                                }}
                            >
                                <ShoppingCart size={20} />
                                Go to Cart
                            </button>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default Promotions;
