import { Copy, Gift, Percent, ShoppingCart, Sparkles, Tag, TrendingUp } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const Deals = () => {
    const navigate = useNavigate();
    const [promos, setPromos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [copiedCode, setCopiedCode] = useState(null);
    const [selectedCategory, setSelectedCategory] = useState('all');

    useEffect(() => {
        fetchPromos();
    }, []);

    const fetchPromos = async () => {
        setLoading(true);
        try {
            const response = await api.get('/promo-codes?include_expired=false');

            // API returns { success: true, data: [...], count: N }
            const promoCodes = response.data.data || [];

            // Filter only active promos (not expired) - extra safety check
            const activePromos = promoCodes.filter(promo => {
                const expiryDate = new Date(promo.expiry_date);
                return expiryDate > new Date();
            });

            setPromos(activePromos);
        } catch (error) {
            console.error('Failed to fetch promos:', error);

            // If not authenticated, show empty state
            if (error.response?.status === 401) {
                console.log('Not authenticated - showing empty deals');
            }

            setPromos([]); // Set empty array on error
        } finally {
            setLoading(false);
        }
    };

    const copyPromoCode = (code) => {
        navigator.clipboard.writeText(code);
        setCopiedCode(code);
        setTimeout(() => setCopiedCode(null), 2000);
    };

    const getPromoIcon = (discount) => {
        if (discount >= 30) return '🎉';
        if (discount >= 20) return '🎁';
        if (discount >= 10) return '✨';
        return '🏷️';
    };

    const getPromoColor = (discount) => {
        if (discount >= 30) return { bg: '#FFE5E5', border: '#E53E3E', text: '#E53E3E' };
        if (discount >= 20) return { bg: '#FFF5E5', border: '#DD6B20', text: '#DD6B20' };
        if (discount >= 10) return { bg: '#E6F7EE', border: '#48BB78', text: '#48BB78' };
        return { bg: '#EBF8FF', border: '#3182CE', text: '#3182CE' };
    };

    const categories = ['all', ...new Set(promos.map(p => p.category_name).filter(Boolean))];
    const filteredPromos = selectedCategory === 'all'
        ? promos
        : promos.filter(p => p.category_name === selectedCategory);

    if (loading) {
        return (
            <div style={{ fontFamily: 'Fredoka, sans-serif', minHeight: '100vh', background: '#FFF9F0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '60px', marginBottom: '20px' }}>🎁</div>
                    <p style={{ fontSize: '18px', color: '#4A5568' }}>Loading amazing deals...</p>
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
                <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
                    <div style={{ fontSize: '60px', marginBottom: '20px' }}>🎉</div>
                    <h1 style={{ fontSize: '56px', fontWeight: 'bold', marginBottom: '20px' }}>
                        Amazing Deals & Offers
                    </h1>
                    <p style={{ fontSize: '24px', marginBottom: '30px', opacity: 0.95 }}>
                        Save big on your favorite toys with exclusive promo codes!
                    </p>
                    <div style={{ display: 'flex', gap: '30px', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <Percent size={24} />
                            <span style={{ fontSize: '18px' }}>Up to 50% OFF</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <Gift size={24} />
                            <span style={{ fontSize: '18px' }}>Free Shipping</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <Sparkles size={24} />
                            <span style={{ fontSize: '18px' }}>Limited Time</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Main Content */}
            <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '60px 20px' }}>
                {/* Category Filter */}
                <div style={{ marginBottom: '40px' }}>
                    <h2 style={{ fontSize: '28px', fontWeight: 'bold', color: '#2D3748', marginBottom: '20px', textAlign: 'center' }}>
                        Browse by Category
                    </h2>
                    <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                style={{
                                    padding: '12px 28px',
                                    borderRadius: '50px',
                                    border: selectedCategory === cat ? '3px solid #E53E3E' : '3px solid #E2E8F0',
                                    background: selectedCategory === cat ? '#FFE5E5' : 'white',
                                    color: selectedCategory === cat ? '#E53E3E' : '#4A5568',
                                    fontSize: '16px',
                                    fontWeight: 'bold',
                                    cursor: 'pointer',
                                    transition: 'all 0.3s ease',
                                    textTransform: 'capitalize'
                                }}
                            >
                                {cat === 'all' ? '🎯 All Deals' : `${cat}`}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Promo Cards Grid */}
                {filteredPromos.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '60px 20px' }}>
                        <div style={{ fontSize: '80px', marginBottom: '20px' }}>😔</div>
                        <h3 style={{ fontSize: '28px', fontWeight: 'bold', color: '#2D3748', marginBottom: '12px' }}>
                            No deals available
                        </h3>
                        <p style={{ fontSize: '16px', color: '#4A5568', marginBottom: '24px' }}>
                            Check back soon for amazing offers!
                        </p>
                        <button
                            onClick={() => navigate('/products')}
                            style={{
                                background: 'linear-gradient(135deg, #E53E3E, #FF6B47)',
                                color: 'white',
                                border: 'none',
                                padding: '16px 40px',
                                borderRadius: '50px',
                                fontSize: '18px',
                                fontWeight: 'bold',
                                cursor: 'pointer',
                                boxShadow: '0 6px 0px #C53030'
                            }}
                        >
                            Browse Products
                        </button>
                    </div>
                ) : (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '30px' }}>
                        {filteredPromos.map((promo) => {
                            const colors = getPromoColor(promo.discount_percentage);
                            const daysLeft = Math.ceil((new Date(promo.expiry_date) - new Date()) / (1000 * 60 * 60 * 24));

                            return (
                                <div
                                    key={promo.promo_code_id}
                                    style={{
                                        background: 'white',
                                        borderRadius: '25px',
                                        padding: '30px',
                                        border: `4px solid ${colors.border}`,
                                        boxShadow: '0 8px 0px rgba(0,0,0,0.08)',
                                        transition: 'all 0.3s ease',
                                        position: 'relative',
                                        overflow: 'hidden'
                                    }}
                                >
                                    {/* Discount Badge */}
                                    <div style={{
                                        position: 'absolute',
                                        top: '20px',
                                        right: '20px',
                                        background: colors.border,
                                        color: 'white',
                                        padding: '12px 20px',
                                        borderRadius: '50px',
                                        fontSize: '24px',
                                        fontWeight: 'bold',
                                        boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
                                    }}>
                                        {promo.discount_percentage}% OFF
                                    </div>

                                    {/* Icon */}
                                    <div style={{ fontSize: '48px', marginBottom: '15px' }}>
                                        {getPromoIcon(promo.discount_percentage)}
                                    </div>

                                    {/* Category */}
                                    {promo.category_name && (
                                        <div style={{
                                            display: 'inline-block',
                                            background: colors.bg,
                                            color: colors.text,
                                            padding: '6px 16px',
                                            borderRadius: '50px',
                                            fontSize: '14px',
                                            fontWeight: '600',
                                            marginBottom: '15px'
                                        }}>
                                            {promo.category_name}
                                        </div>
                                    )}

                                    {/* Description */}
                                    <h3 style={{ fontSize: '22px', fontWeight: 'bold', color: '#2D3748', marginBottom: '12px' }}>
                                        {promo.description || `${promo.discount_percentage}% Off ${promo.category_name || 'All Products'}`}
                                    </h3>

                                    {/* Promo Code */}
                                    <div style={{
                                        background: colors.bg,
                                        border: `2px dashed ${colors.border}`,
                                        borderRadius: '15px',
                                        padding: '20px',
                                        marginBottom: '20px',
                                        textAlign: 'center'
                                    }}>
                                        <div style={{ fontSize: '12px', color: '#718096', marginBottom: '8px', fontWeight: '600' }}>
                                            PROMO CODE
                                        </div>
                                        <div style={{ fontSize: '28px', fontWeight: 'bold', color: colors.text, letterSpacing: '2px', marginBottom: '12px' }}>
                                            {promo.code}
                                        </div>
                                        <button
                                            onClick={() => copyPromoCode(promo.code)}
                                            style={{
                                                background: copiedCode === promo.code ? '#48BB78' : colors.border,
                                                color: 'white',
                                                border: 'none',
                                                padding: '10px 24px',
                                                borderRadius: '50px',
                                                fontSize: '14px',
                                                fontWeight: 'bold',
                                                cursor: 'pointer',
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '8px',
                                                margin: '0 auto',
                                                transition: 'all 0.3s ease'
                                            }}
                                        >
                                            {copiedCode === promo.code ? (
                                                <>✓ Copied!</>
                                            ) : (
                                                <>
                                                    <Copy size={16} />
                                                    Copy Code
                                                </>
                                            )}
                                        </button>
                                    </div>

                                    {/* Details */}
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: '#4A5568' }}>
                                            <Tag size={16} color={colors.text} />
                                            <span>Valid for {promo.category_name || 'All Categories'}</span>
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: '#4A5568' }}>
                                            <TrendingUp size={16} color={colors.text} />
                                            <span>
                                                {promo.max_uses ? `${Math.max(0, promo.max_uses - (promo.used_count || 0))} uses left` : 'Unlimited uses'}
                                            </span>
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: daysLeft <= 3 ? '#E53E3E' : '#4A5568', fontWeight: daysLeft <= 3 ? 'bold' : 'normal' }}>
                                            <Sparkles size={16} color={daysLeft <= 3 ? '#E53E3E' : colors.text} />
                                            <span>
                                                {daysLeft <= 0 ? 'Expired' : daysLeft === 1 ? 'Expires today!' : `${daysLeft} days left`}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Shop Now Button */}
                                    <button
                                        onClick={() => navigate('/products')}
                                        style={{
                                            width: '100%',
                                            background: 'linear-gradient(135deg, #E53E3E, #FF6B47)',
                                            color: 'white',
                                            border: 'none',
                                            padding: '16px',
                                            borderRadius: '50px',
                                            fontSize: '16px',
                                            fontWeight: 'bold',
                                            cursor: 'pointer',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            gap: '10px',
                                            boxShadow: '0 4px 0px #C53030',
                                            transition: 'all 0.3s ease'
                                        }}
                                    >
                                        <ShoppingCart size={20} />
                                        Shop Now
                                    </button>
                                </div>
                            );
                        })}
                    </div>
                )}

                {/* How to Use Section */}
                <div style={{
                    background: 'white',
                    borderRadius: '25px',
                    padding: '40px',
                    marginTop: '60px',
                    border: '4px solid #FFE5E5',
                    boxShadow: '0 8px 0px rgba(0,0,0,0.08)'
                }}>
                    <h2 style={{ fontSize: '32px', fontWeight: 'bold', color: '#2D3748', marginBottom: '30px', textAlign: 'center' }}>
                        How to Use Promo Codes
                    </h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px' }}>
                        {[
                            { step: '1', icon: '🛍️', title: 'Shop Products', desc: 'Browse and add items to your cart' },
                            { step: '2', icon: '📋', title: 'Copy Code', desc: 'Click "Copy Code" on any deal' },
                            { step: '3', icon: '🛒', title: 'Go to Checkout', desc: 'Proceed to checkout page' },
                            { step: '4', icon: '✨', title: 'Apply & Save', desc: 'Paste code and enjoy discount!' }
                        ].map((item) => (
                            <div key={item.step} style={{ textAlign: 'center' }}>
                                <div style={{
                                    width: '80px',
                                    height: '80px',
                                    background: 'linear-gradient(135deg, #E53E3E, #FF6B47)',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    margin: '0 auto 20px',
                                    fontSize: '40px'
                                }}>
                                    {item.icon}
                                </div>
                                <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: '#2D3748', marginBottom: '10px' }}>
                                    Step {item.step}: {item.title}
                                </h3>
                                <p style={{ fontSize: '16px', color: '#4A5568' }}>
                                    {item.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Deals;
