import { ChevronRight, Gift, ShoppingCart, Sparkles, Star, TrendingUp, Trophy, Zap } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const Loyalty = () => {
    const navigate = useNavigate();
    const { user, isAuthenticated, loading: authLoading } = useAuth();
    const [loyaltyData, setLoyaltyData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [showRedeemModal, setShowRedeemModal] = useState(false);
    const [selectedReward, setSelectedReward] = useState(null);
    const [pointsHistory, setPointsHistory] = useState([]);

    useEffect(() => {
        // Wait for auth to finish loading before checking authentication
        if (authLoading) return;

        if (!isAuthenticated) {
            navigate('/login', { state: { from: { pathname: '/loyalty' } } });
            return;
        }
        fetchLoyaltyData();
    }, [isAuthenticated, authLoading]);

    const fetchLoyaltyData = async () => {
        try {
            // Fetch loyalty account from API
            const response = await api.get('/loyalty/points');

            if (response.data.success) {
                setLoyaltyData(response.data.data);
            }

            // TODO: Fetch points history when endpoint is available
            // For now, show empty history
            setPointsHistory([]);

            // Uncomment to use real API
            // const response = await loyaltyAPI.getPoints();
            // setLoyaltyData(response.data.data);
            // const historyResponse = await loyaltyAPI.getHistory();
            // setPointsHistory(historyResponse.data.data);
        } catch (error) {
            console.error('Error fetching loyalty data:', error);
        } finally {
            setLoading(false);
        }
    };

    const tiers = [
        {
            name: 'Bronze',
            minPoints: 0,
            maxPoints: 499,
            color: '#CD7F32',
            gradient: 'linear-gradient(135deg, #CD7F32, #E6A85C)',
            icon: '🥉',
            benefits: ['1 point per $10 spent', 'Birthday bonus: 50 points', 'Early sale access']
        },
        {
            name: 'Silver',
            minPoints: 500,
            maxPoints: 1499,
            color: '#C0C0C0',
            gradient: 'linear-gradient(135deg, #C0C0C0, #E8E8E8)',
            icon: '🥈',
            benefits: ['1.5 points per $10 spent', 'Birthday bonus: 100 points', 'Free shipping on all orders', 'Exclusive discounts']
        },
        {
            name: 'Gold',
            minPoints: 1500,
            maxPoints: Infinity,
            color: '#FFD700',
            gradient: 'linear-gradient(135deg, #FFD700, #FFA500)',
            icon: '🥇',
            benefits: ['2 points per $10 spent', 'Birthday bonus: 200 points', 'Free express shipping', 'VIP customer support', 'Exclusive products access']
        }
    ];

    const rewardsCatalog = [
        { id: 1, name: 'Teddy Bear Plush', points: 500, image: 'https://images.unsplash.com/photo-1551361415-69c87624334f?w=200&h=200&fit=crop', stock: 10 },
        { id: 2, name: 'Building Blocks Set', points: 800, image: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=200&h=200&fit=crop', stock: 5 },
        { id: 3, name: 'Art Supply Kit', points: 600, image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=200&h=200&fit=crop', stock: 15 },
        { id: 4, name: 'Puzzle Game', points: 400, image: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=200&h=200&fit=crop', stock: 20 },
        { id: 5, name: 'Kids Scooter', points: 1500, image: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=200&h=200&fit=crop', stock: 3 },
        { id: 6, name: 'Dollhouse Set', points: 1200, image: 'https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?w=200&h=200&fit=crop', stock: 8 }
    ];

    const getCurrentTier = () => {
        if (!loyaltyData) return tiers[0];
        return tiers.find(t => loyaltyData.total_points >= t.minPoints && loyaltyData.total_points <= t.maxPoints) || tiers[0];
    };

    const getNextTier = () => {
        const currentTier = getCurrentTier();
        const currentIndex = tiers.findIndex(t => t.name === currentTier.name);
        return currentIndex < tiers.length - 1 ? tiers[currentIndex + 1] : null;
    };

    const getProgressToNextTier = () => {
        if (!loyaltyData) return 0;
        const nextTier = getNextTier();
        if (!nextTier) return 100;
        const currentTier = getCurrentTier();
        const progress = ((loyaltyData.total_points - currentTier.minPoints) / (nextTier.minPoints - currentTier.minPoints)) * 100;
        return Math.min(progress, 100);
    };

    const handleRedeem = (reward) => {
        if (loyaltyData.total_points >= reward.points) {
            setSelectedReward(reward);
            setShowRedeemModal(true);
        }
    };

    const confirmRedeem = async () => {
        try {
            // Simulate API call
            alert(`Successfully redeemed ${selectedReward.name} for ${selectedReward.points} points!`);

            // Update local state
            setLoyaltyData(prev => ({
                ...prev,
                total_points: prev.total_points - selectedReward.points,
                points_redeemed: prev.points_redeemed + selectedReward.points
            }));

            setShowRedeemModal(false);
            setSelectedReward(null);

            // Uncomment to use real API
            // await loyaltyAPI.redeemPoints({ reward_id: selectedReward.id });
            // fetchLoyaltyData();
        } catch (error) {
            console.error('Error redeeming points:', error);
            alert('Failed to redeem points. Please try again.');
        }
    };

    if (authLoading || loading) {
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
                    <p style={{ fontSize: '18px', color: '#4A5568' }}>Loading loyalty data...</p>
                    <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
                </div>
            </div>
        );
    }

    // Show loading state while fetching data
    if (loading || !loyaltyData) {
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
                    <p style={{ fontSize: '18px', color: '#4A5568' }}>Loading your loyalty rewards...</p>
                    <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
                </div>
            </div>
        );
    }

    const currentTier = getCurrentTier();
    const nextTier = getNextTier();
    const progressPercent = getProgressToNextTier();
    const pointsToNextTier = nextTier ? nextTier.minPoints - loyaltyData.total_points : 0;

    return (
        <div style={{ fontFamily: 'Fredoka, sans-serif', minHeight: '100vh', background: '#FFF9F0' }}>
            {/* Hero Section */}
            <section style={{
                background: currentTier.gradient,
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
                }}>⭐</div>
                <div style={{
                    position: 'absolute',
                    bottom: '30px',
                    right: '15%',
                    fontSize: '50px',
                    opacity: 0.2,
                    animation: 'float 4s ease-in-out infinite'
                }}>🏆</div>

                <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
                    <div style={{ fontSize: '80px', marginBottom: '16px' }}>{currentTier.icon}</div>
                    <h1 style={{ fontSize: '56px', fontWeight: 'bold', marginBottom: '16px' }}>
                        {loyaltyData.total_points.toLocaleString()} Points
                    </h1>
                    <div style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '12px',
                        background: 'rgba(255,255,255,0.2)',
                        padding: '16px 32px',
                        borderRadius: '50px',
                        backdropFilter: 'blur(10px)',
                        marginBottom: '32px'
                    }}>
                        <Trophy size={24} />
                        <span style={{ fontSize: '20px', fontWeight: '600' }}>
                            {currentTier.name} Member
                        </span>
                    </div>

                    {nextTier && (
                        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', fontSize: '16px' }}>
                                <span>{pointsToNextTier} points to {nextTier.name}</span>
                                <span>{Math.round(progressPercent)}%</span>
                            </div>
                            <div style={{
                                height: '12px',
                                background: 'rgba(255,255,255,0.3)',
                                borderRadius: '10px',
                                overflow: 'hidden'
                            }}>
                                <div style={{
                                    height: '100%',
                                    width: `${progressPercent}%`,
                                    background: 'white',
                                    transition: 'width 0.3s ease',
                                    boxShadow: '0 0 10px rgba(255,255,255,0.5)'
                                }} />
                            </div>
                        </div>
                    )}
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
                {/* Tier Cards */}
                <div style={{ marginBottom: '80px' }}>
                    <h2 style={{ fontSize: '32px', fontWeight: 'bold', color: '#2D3748', marginBottom: '32px', textAlign: 'center' }}>
                        Membership Tiers
                    </h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
                        {tiers.map((tier) => {
                            const isCurrentTier = tier.name === currentTier.name;
                            return (
                                <div
                                    key={tier.name}
                                    style={{
                                        background: 'white',
                                        borderRadius: '25px',
                                        padding: '40px',
                                        border: isCurrentTier ? `4px solid ${tier.color}` : '4px solid #FFF9F0',
                                        boxShadow: isCurrentTier ? `0 12px 0px ${tier.color}40` : '0 8px 0px rgba(0,0,0,0.08)',
                                        position: 'relative',
                                        transition: 'all 0.3s ease',
                                        transform: isCurrentTier ? 'scale(1.05)' : 'scale(1)'
                                    }}
                                >
                                    {isCurrentTier && (
                                        <div style={{
                                            position: 'absolute',
                                            top: '-12px',
                                            right: '24px',
                                            background: tier.gradient,
                                            color: 'white',
                                            padding: '8px 20px',
                                            borderRadius: '50px',
                                            fontSize: '14px',
                                            fontWeight: 'bold',
                                            boxShadow: `0 4px 12px ${tier.color}60`
                                        }}>
                                            YOUR TIER
                                        </div>
                                    )}

                                    <div style={{ textAlign: 'center', marginBottom: '24px' }}>
                                        <div style={{ fontSize: '60px', marginBottom: '16px' }}>{tier.icon}</div>
                                        <h3 style={{ fontSize: '28px', fontWeight: 'bold', color: '#2D3748', marginBottom: '8px' }}>
                                            {tier.name}
                                        </h3>
                                        <p style={{ fontSize: '16px', color: '#718096' }}>
                                            {tier.maxPoints === Infinity ? `${tier.minPoints}+ points` : `${tier.minPoints}-${tier.maxPoints} points`}
                                        </p>
                                    </div>

                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                        {tier.benefits.map((benefit, index) => (
                                            <div key={index} style={{ display: 'flex', alignItems: 'start', gap: '12px' }}>
                                                <div style={{
                                                    width: '24px',
                                                    height: '24px',
                                                    borderRadius: '50%',
                                                    background: tier.gradient,
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    flexShrink: 0
                                                }}>
                                                    <Sparkles size={14} color="white" />
                                                </div>
                                                <span style={{ fontSize: '14px', color: '#4A5568', lineHeight: '1.6' }}>
                                                    {benefit}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Rewards Catalog */}
                <div style={{ marginBottom: '80px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px' }}>
                        <h2 style={{ fontSize: '32px', fontWeight: 'bold', color: '#2D3748', display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <Gift size={32} color="#E53E3E" />
                            Redeem Your Points
                        </h2>
                        <div style={{
                            background: 'linear-gradient(135deg, #E53E3E, #FF6B47)',
                            color: 'white',
                            padding: '10px 24px',
                            borderRadius: '50px',
                            fontSize: '16px',
                            fontWeight: 'bold'
                        }}>
                            {loyaltyData.total_points} Points Available
                        </div>
                    </div>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                        gap: '24px'
                    }}>
                        {rewardsCatalog.map((reward) => {
                            const canRedeem = loyaltyData.total_points >= reward.points;
                            return (
                                <div
                                    key={reward.id}
                                    style={{
                                        background: 'white',
                                        borderRadius: '25px',
                                        overflow: 'hidden',
                                        border: '4px solid #FFF9F0',
                                        boxShadow: '0 8px 0px rgba(0,0,0,0.08)',
                                        transition: 'all 0.3s ease',
                                        opacity: canRedeem ? 1 : 0.6
                                    }}
                                    onMouseEnter={(e) => {
                                        if (canRedeem) {
                                            e.currentTarget.style.transform = 'translateY(-8px)';
                                            e.currentTarget.style.boxShadow = '0 16px 0px rgba(0,0,0,0.08)';
                                        }
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.transform = 'translateY(0)';
                                        e.currentTarget.style.boxShadow = '0 8px 0px rgba(0,0,0,0.08)';
                                    }}
                                >
                                    <div style={{ position: 'relative' }}>
                                        <img
                                            src={reward.image}
                                            alt={reward.name}
                                            style={{ width: '100%', height: '200px', objectFit: 'cover' }}
                                        />
                                        <div style={{
                                            position: 'absolute',
                                            top: '12px',
                                            right: '12px',
                                            background: 'linear-gradient(135deg, #FFD700, #FFA500)',
                                            color: 'white',
                                            padding: '8px 16px',
                                            borderRadius: '50px',
                                            fontSize: '14px',
                                            fontWeight: 'bold',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '6px',
                                            boxShadow: '0 4px 12px rgba(255,215,0,0.4)'
                                        }}>
                                            <Star size={16} fill="white" />
                                            {reward.points}
                                        </div>
                                    </div>

                                    <div style={{ padding: '24px' }}>
                                        <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#2D3748', marginBottom: '12px' }}>
                                            {reward.name}
                                        </h3>

                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                                            <div style={{
                                                background: reward.stock > 5 ? '#E6F7EE' : '#FFF5E5',
                                                color: reward.stock > 5 ? '#48BB78' : '#DD6B20',
                                                padding: '6px 12px',
                                                borderRadius: '50px',
                                                fontSize: '12px',
                                                fontWeight: '600'
                                            }}>
                                                {reward.stock} in stock
                                            </div>
                                        </div>

                                        <button
                                            onClick={() => handleRedeem(reward)}
                                            disabled={!canRedeem}
                                            style={{
                                                width: '100%',
                                                background: canRedeem ? 'linear-gradient(135deg, #E53E3E, #FF6B47)' : '#E2E8F0',
                                                color: 'white',
                                                border: 'none',
                                                padding: '14px 24px',
                                                borderRadius: '50px',
                                                fontSize: '16px',
                                                fontWeight: 'bold',
                                                cursor: canRedeem ? 'pointer' : 'not-allowed',
                                                boxShadow: canRedeem ? '0 6px 0px #C53030' : 'none',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                gap: '8px'
                                            }}
                                        >
                                            {canRedeem ? (
                                                <>
                                                    <Zap size={18} />
                                                    Redeem Now
                                                </>
                                            ) : (
                                                `Need ${reward.points - loyaltyData.total_points} more points`
                                            )}
                                        </button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Points History */}
                <div style={{ marginBottom: '80px' }}>
                    <h2 style={{ fontSize: '32px', fontWeight: 'bold', color: '#2D3748', marginBottom: '32px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <TrendingUp size={32} color="#E53E3E" />
                        Points History
                    </h2>

                    <div style={{
                        background: 'white',
                        borderRadius: '25px',
                        padding: '32px',
                        border: '4px solid #FFF9F0',
                        boxShadow: '0 8px 0px rgba(0,0,0,0.08)'
                    }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            {pointsHistory.map((transaction) => (
                                <div
                                    key={transaction.id}
                                    style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        padding: '20px',
                                        background: '#FFF9F0',
                                        borderRadius: '15px',
                                        transition: 'all 0.3s ease'
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.background = '#FFE8CC';
                                        e.currentTarget.style.transform = 'translateX(8px)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.background = '#FFF9F0';
                                        e.currentTarget.style.transform = 'translateX(0)';
                                    }}
                                >
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                                        <div style={{
                                            width: '48px',
                                            height: '48px',
                                            borderRadius: '50%',
                                            background: transaction.type === 'earned' ? 'linear-gradient(135deg, #48BB78, #68D391)' : 'linear-gradient(135deg, #E53E3E, #FF6B47)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center'
                                        }}>
                                            {transaction.type === 'earned' ? <TrendingUp size={24} color="white" /> : <Gift size={24} color="white" />}
                                        </div>
                                        <div>
                                            <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#2D3748', marginBottom: '4px' }}>
                                                {transaction.description}
                                            </div>
                                            <div style={{ fontSize: '14px', color: '#718096' }}>
                                                {new Date(transaction.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                                            </div>
                                        </div>
                                    </div>
                                    <div style={{
                                        fontSize: '24px',
                                        fontWeight: 'bold',
                                        color: transaction.type === 'earned' ? '#48BB78' : '#E53E3E'
                                    }}>
                                        {transaction.points > 0 ? '+' : ''}{transaction.points}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* How It Works */}
                <div>
                    <h2 style={{ fontSize: '32px', fontWeight: 'bold', color: '#2D3748', marginBottom: '32px', textAlign: 'center' }}>
                        How to Earn Points
                    </h2>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
                        <div style={{
                            background: 'white',
                            borderRadius: '25px',
                            padding: '40px',
                            textAlign: 'center',
                            border: '4px solid #FFF9F0',
                            boxShadow: '0 8px 0px rgba(0,0,0,0.08)'
                        }}>
                            <div style={{
                                width: '80px',
                                height: '80px',
                                margin: '0 auto 24px',
                                borderRadius: '50%',
                                background: 'linear-gradient(135deg, #E53E3E, #FF6B47)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '40px'
                            }}>
                                🛒
                            </div>
                            <h3 style={{ fontSize: '22px', fontWeight: 'bold', color: '#2D3748', marginBottom: '12px' }}>
                                Shop & Earn
                            </h3>
                            <p style={{ fontSize: '16px', color: '#4A5568', lineHeight: '1.6' }}>
                                Earn 1-2 points for every $10 spent, depending on your tier level.
                            </p>
                        </div>

                        <div style={{
                            background: 'white',
                            borderRadius: '25px',
                            padding: '40px',
                            textAlign: 'center',
                            border: '4px solid #FFF9F0',
                            boxShadow: '0 8px 0px rgba(0,0,0,0.08)'
                        }}>
                            <div style={{
                                width: '80px',
                                height: '80px',
                                margin: '0 auto 24px',
                                borderRadius: '50%',
                                background: 'linear-gradient(135deg, #805AD5, #B794F6)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '40px'
                            }}>
                                🎂
                            </div>
                            <h3 style={{ fontSize: '22px', fontWeight: 'bold', color: '#2D3748', marginBottom: '12px' }}>
                                Birthday Bonus
                            </h3>
                            <p style={{ fontSize: '16px', color: '#4A5568', lineHeight: '1.6' }}>
                                Get 50-200 bonus points on your birthday based on your tier.
                            </p>
                        </div>

                        <div style={{
                            background: 'white',
                            borderRadius: '25px',
                            padding: '40px',
                            textAlign: 'center',
                            border: '4px solid #FFF9F0',
                            boxShadow: '0 8px 0px rgba(0,0,0,0.08)'
                        }}>
                            <div style={{
                                width: '80px',
                                height: '80px',
                                margin: '0 auto 24px',
                                borderRadius: '50%',
                                background: 'linear-gradient(135deg, #48BB78, #68D391)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '40px'
                            }}>
                                ⭐
                            </div>
                            <h3 style={{ fontSize: '22px', fontWeight: 'bold', color: '#2D3748', marginBottom: '12px' }}>
                                Special Promotions
                            </h3>
                            <p style={{ fontSize: '16px', color: '#4A5568', lineHeight: '1.6' }}>
                                Earn bonus points during special events and seasonal promotions.
                            </p>
                        </div>
                    </div>

                    {/* CTA Button */}
                    <div style={{ textAlign: 'center', marginTop: '48px' }}>
                        <button
                            onClick={() => navigate('/products')}
                            style={{
                                background: 'linear-gradient(135deg, #E53E3E, #FF6B47)',
                                color: 'white',
                                border: 'none',
                                padding: '20px 48px',
                                borderRadius: '50px',
                                fontSize: '18px',
                                fontWeight: 'bold',
                                cursor: 'pointer',
                                boxShadow: '0 6px 0px #C53030',
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '12px',
                                transition: 'all 0.3s ease'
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
                            <ShoppingCart size={22} />
                            Start Shopping & Earning
                            <ChevronRight size={22} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Redeem Modal */}
            {showRedeemModal && selectedReward && (
                <>
                    <div
                        onClick={() => setShowRedeemModal(false)}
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
                        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                            <div style={{ fontSize: '60px', marginBottom: '16px' }}>🎁</div>
                            <h3 style={{ fontSize: '28px', fontWeight: 'bold', color: '#2D3748', marginBottom: '12px' }}>
                                Redeem Reward?
                            </h3>
                            <p style={{ fontSize: '16px', color: '#718096' }}>
                                Confirm your redemption
                            </p>
                        </div>

                        <div style={{
                            background: '#FFF9F0',
                            borderRadius: '20px',
                            padding: '24px',
                            marginBottom: '24px'
                        }}>
                            <img
                                src={selectedReward.image}
                                alt={selectedReward.name}
                                style={{
                                    width: '100%',
                                    height: '200px',
                                    objectFit: 'cover',
                                    borderRadius: '15px',
                                    marginBottom: '16px'
                                }}
                            />
                            <h4 style={{ fontSize: '20px', fontWeight: 'bold', color: '#2D3748', marginBottom: '12px' }}>
                                {selectedReward.name}
                            </h4>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                <div style={{ fontSize: '16px', color: '#4A5568' }}>
                                    Points Required:
                                </div>
                                <div style={{
                                    fontSize: '24px',
                                    fontWeight: 'bold',
                                    color: '#E53E3E',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '6px'
                                }}>
                                    <Star size={20} fill="#FFD700" color="#FFD700" />
                                    {selectedReward.points}
                                </div>
                            </div>
                        </div>

                        <div style={{
                            background: '#E6F7EE',
                            border: '2px solid #48BB78',
                            borderRadius: '15px',
                            padding: '16px',
                            marginBottom: '24px'
                        }}>
                            <div style={{ fontSize: '14px', color: '#2D3748', marginBottom: '8px' }}>
                                <strong>Current Points:</strong> {loyaltyData.total_points}
                            </div>
                            <div style={{ fontSize: '14px', color: '#2D3748' }}>
                                <strong>After Redemption:</strong> {loyaltyData.total_points - selectedReward.points}
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '12px' }}>
                            <button
                                onClick={() => setShowRedeemModal(false)}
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
                                onClick={confirmRedeem}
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
                                <Zap size={20} />
                                Confirm Redeem
                            </button>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default Loyalty;
