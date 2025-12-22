import { Calendar, Percent, Plus, Search, Tag, Trash2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const Promotions = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { user, isAuthenticated, authLoading } = useAuth();

    const [promos, setPromos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterCategory, setFilterCategory] = useState('all');
    const [filterStatus, setFilterStatus] = useState('all');
    const [showModal, setShowModal] = useState(false);
    const [modalMode, setModalMode] = useState('add');
    const [selectedPromo, setSelectedPromo] = useState(null);
    const [formData, setFormData] = useState({
        code: '',
        discount_percentage: '',
        description: '',
        expiry_date: '',
        max_uses: 100,
        category_id: ''
    });

    const categories = [
        { id: 1, name: 'Baby Care' },
        { id: 2, name: 'Toys & Games' },
        { id: 3, name: 'Art & Craft' },
        { id: 4, name: 'Ride Ons' },
        { id: 5, name: 'Furniture' }
    ];

    useEffect(() => {
        if (!authLoading) {
            if (!isAuthenticated) {
                navigate('/login', { state: { from: location.pathname } });
            } else if (user?.role !== 'admin') {
                navigate('/');
            }
        }
    }, [isAuthenticated, authLoading, navigate, location, user]);

    useEffect(() => {
        if (isAuthenticated && user?.role === 'admin') {
            fetchPromos();
        }
    }, [isAuthenticated, user]);

    const fetchPromos = async () => {
        setLoading(true);
        try {
            const response = await api.get('/promo-codes?include_expired=true');
            setPromos(response.data.data || []);
        } catch (error) {
            console.error('Error fetching promotions:', error);
            alert('Failed to load promotions');
        } finally {
            setLoading(false);
        }
    };

    const getCategoryName = (categoryId) => {
        const category = categories.find(c => c.id === categoryId);
        return category ? category.name : 'All Categories';
    };

    const getStatus = (promo) => {
        const now = new Date();
        const expiry = new Date(promo.expiry_date);
        if (expiry < now) return 'expired';
        if (promo.current_uses >= promo.max_uses) return 'full';
        return 'active';
    };

    const filteredPromos = promos.filter(promo => {
        const matchesSearch = promo.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
            promo.description?.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = filterCategory === 'all' || promo.category_id === parseInt(filterCategory);
        const status = getStatus(promo);
        const matchesStatus = filterStatus === 'all' || status === filterStatus;
        return matchesSearch && matchesCategory && matchesStatus;
    });

    const handleAddPromo = () => {
        setModalMode('add');
        setFormData({
            code: '',
            discount_percentage: '',
            description: '',
            expiry_date: '',
            max_uses: 100,
            category_id: ''
        });
        setShowModal(true);
    };

    const handleEditPromo = (promo) => {
        setModalMode('edit');
        setSelectedPromo(promo);
        setFormData({
            code: promo.code,
            discount_percentage: promo.discount_percentage,
            description: promo.description || '',
            expiry_date: promo.expiry_date.split('T')[0],
            max_uses: promo.max_uses,
            category_id: promo.category_id || ''
        });
        setShowModal(true);
    };

    const handleDeletePromo = async (promoId) => {
        if (window.confirm('Are you sure you want to delete this promotion? This action cannot be undone.')) {
            try {
                const response = await api.delete(`/promo-codes/${promoId}`);
                if (response.data.success) {
                    alert('Promotion deleted successfully!');
                    fetchPromos();
                }
            } catch (error) {
                console.error('Error deleting promotion:', error);
                alert(error.response?.data?.message || 'Failed to delete promotion');
            }
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const submitData = {
                ...formData,
                discount_percentage: parseFloat(formData.discount_percentage),
                max_uses: parseInt(formData.max_uses),
                category_id: formData.category_id ? parseInt(formData.category_id) : null
            };

            if (modalMode === 'add') {
                const response = await api.post('/promo-codes', submitData);
                if (response.data.success) {
                    alert('Promotion created successfully!');
                    setShowModal(false);
                    fetchPromos();
                }
            } else {
                // For edit mode - would need PUT endpoint
                alert('Edit functionality coming soon!');
            }
        } catch (error) {
            console.error('Error saving promotion:', error);
            alert(error.response?.data?.message || 'Failed to save promotion');
        } finally {
            setLoading(false);
        }
    };

    if (!isAuthenticated || user?.role !== 'admin') {
        return null;
    }

    if (loading && promos.length === 0) {
        return (
            <div style={{ fontFamily: 'Fredoka, sans-serif', minHeight: '100vh', background: '#FFF9F0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ textAlign: 'center' }}>
                    <div style={{ width: '60px', height: '60px', border: '6px solid #FFE5E5', borderTop: '6px solid #E53E3E', borderRadius: '50%', animation: 'spin 1s linear infinite', margin: '0 auto 20px' }} />
                    <p style={{ fontSize: '18px', color: '#4A5568' }}>Loading promotions...</p>
                    <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
                </div>
            </div>
        );
    }

    return (
        <div style={{ fontFamily: 'Fredoka, sans-serif', minHeight: '100vh', background: '#FFF9F0', padding: '40px 20px' }}>
            <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
                {/* Header */}
                <div style={{ marginBottom: '40px' }}>
                    <h1 style={{ fontSize: '42px', fontWeight: 'bold', color: '#2D3748', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <Percent size={40} color="#E53E3E" />
                        Promotion Management
                    </h1>
                    <p style={{ fontSize: '18px', color: '#718096' }}>
                        Create and manage promotional discount codes
                    </p>
                </div>

                {/* Controls */}
                <div style={{ background: 'white', borderRadius: '25px', padding: '32px', marginBottom: '32px', border: '4px solid #FFF9F0', boxShadow: '0 8px 0px rgba(0,0,0,0.08)' }}>
                    <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div style={{ display: 'flex', gap: '16px', flex: 1, flexWrap: 'wrap' }}>
                            <div style={{ position: 'relative', flex: '1 1 300px' }}>
                                <Search size={20} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#718096' }} />
                                <input
                                    type="text"
                                    placeholder="Search by code or description..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    style={{ width: '100%', padding: '14px 20px 14px 48px', borderRadius: '15px', border: '3px solid #E2E8F0', fontSize: '16px', outline: 'none' }}
                                />
                            </div>

                            <select
                                value={filterCategory}
                                onChange={(e) => setFilterCategory(e.target.value)}
                                style={{ padding: '14px 20px', borderRadius: '15px', border: '3px solid #E2E8F0', fontSize: '16px', background: 'white', cursor: 'pointer' }}
                            >
                                <option value="all">All Categories</option>
                                {categories.map(cat => (
                                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                                ))}
                            </select>

                            <select
                                value={filterStatus}
                                onChange={(e) => setFilterStatus(e.target.value)}
                                style={{ padding: '14px 20px', borderRadius: '15px', border: '3px solid #E2E8F0', fontSize: '16px', background: 'white', cursor: 'pointer' }}
                            >
                                <option value="all">All Status</option>
                                <option value="active">Active</option>
                                <option value="expired">Expired</option>
                                <option value="full">Full</option>
                            </select>
                        </div>

                        <button
                            onClick={handleAddPromo}
                            style={{ background: 'linear-gradient(135deg, #E53E3E, #FF6B47)', color: 'white', border: 'none', padding: '14px 32px', borderRadius: '50px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 6px 0px #C53030', display: 'flex', alignItems: 'center', gap: '10px' }}
                        >
                            <Plus size={20} />
                            Add Promotion
                        </button>
                    </div>
                </div>

                {/* Stats */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '32px' }}>
                    <div style={{ background: 'white', borderRadius: '20px', padding: '24px', border: '4px solid #E6F7EE', boxShadow: '0 6px 0px rgba(0,0,0,0.06)' }}>
                        <div style={{ fontSize: '14px', color: '#718096', marginBottom: '8px', fontWeight: '600' }}>Total Promos</div>
                        <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#2D3748' }}>{promos.length}</div>
                    </div>
                    <div style={{ background: 'white', borderRadius: '20px', padding: '24px', border: '4px solid #E6F7EE', boxShadow: '0 6px 0px rgba(0,0,0,0.06)' }}>
                        <div style={{ fontSize: '14px', color: '#718096', marginBottom: '8px', fontWeight: '600' }}>Active</div>
                        <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#48BB78' }}>{promos.filter(p => getStatus(p) === 'active').length}</div>
                    </div>
                    <div style={{ background: 'white', borderRadius: '20px', padding: '24px', border: '4px solid #FFE5E5', boxShadow: '0 6px 0px rgba(0,0,0,0.06)' }}>
                        <div style={{ fontSize: '14px', color: '#718096', marginBottom: '8px', fontWeight: '600' }}>Expired</div>
                        <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#E53E3E' }}>{promos.filter(p => getStatus(p) === 'expired').length}</div>
                    </div>
                </div>

                {/* Table */}
                <div style={{ background: 'white', borderRadius: '25px', padding: '32px', border: '4px solid #FFF9F0', boxShadow: '0 8px 0px rgba(0,0,0,0.08)', overflowX: 'auto' }}>
                    {filteredPromos.length === 0 ? (
                        <div style={{ textAlign: 'center', padding: '60px 20px' }}>
                            <div style={{ fontSize: '60px', marginBottom: '16px' }}>🎁</div>
                            <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: '#2D3748', marginBottom: '8px' }}>No promotions found</h3>
                            <p style={{ fontSize: '16px', color: '#718096' }}>Create your first promotion to get started!</p>
                        </div>
                    ) : (
                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead>
                                <tr style={{ borderBottom: '3px solid #E2E8F0' }}>
                                    <th style={{ padding: '16px', textAlign: 'left', fontSize: '14px', fontWeight: '700', color: '#4A5568', textTransform: 'uppercase' }}>Code</th>
                                    <th style={{ padding: '16px', textAlign: 'left', fontSize: '14px', fontWeight: '700', color: '#4A5568', textTransform: 'uppercase' }}>Discount</th>
                                    <th style={{ padding: '16px', textAlign: 'left', fontSize: '14px', fontWeight: '700', color: '#4A5568', textTransform: 'uppercase' }}>Category</th>
                                    <th style={{ padding: '16px', textAlign: 'left', fontSize: '14px', fontWeight: '700', color: '#4A5568', textTransform: 'uppercase' }}>Usage</th>
                                    <th style={{ padding: '16px', textAlign: 'left', fontSize: '14px', fontWeight: '700', color: '#4A5568', textTransform: 'uppercase' }}>Expiry</th>
                                    <th style={{ padding: '16px', textAlign: 'left', fontSize: '14px', fontWeight: '700', color: '#4A5568', textTransform: 'uppercase' }}>Status</th>
                                    <th style={{ padding: '16px', textAlign: 'center', fontSize: '14px', fontWeight: '700', color: '#4A5568', textTransform: 'uppercase' }}>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredPromos.map((promo) => {
                                    const status = getStatus(promo);
                                    const statusColors = {
                                        active: { bg: '#E6F7EE', text: '#48BB78' },
                                        expired: { bg: '#FFE5E5', text: '#E53E3E' },
                                        full: { bg: '#FFF5E5', text: '#DD6B20' }
                                    };
                                    const usagePercent = (promo.current_uses / promo.max_uses) * 100;

                                    return (
                                        <tr key={promo.promo_id} style={{ borderBottom: '2px solid #F7FAFC' }}>
                                            <td style={{ padding: '20px 16px' }}>
                                                <div style={{ fontWeight: 'bold', fontSize: '16px', color: '#2D3748', marginBottom: '4px' }}>{promo.code}</div>
                                                <div style={{ fontSize: '13px', color: '#718096' }}>{promo.description}</div>
                                            </td>
                                            <td style={{ padding: '20px 16px' }}>
                                                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'linear-gradient(135deg, #FFE5E5, #FFF9F0)', padding: '8px 16px', borderRadius: '50px', fontWeight: 'bold', color: '#E53E3E' }}>
                                                    <Percent size={16} />
                                                    {promo.discount_percentage}%
                                                </div>
                                            </td>
                                            <td style={{ padding: '20px 16px' }}>
                                                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: '#E6F7EE', padding: '6px 14px', borderRadius: '50px', fontSize: '14px', fontWeight: '600', color: '#48BB78' }}>
                                                    <Tag size={14} />
                                                    {getCategoryName(promo.category_id)}
                                                </div>
                                            </td>
                                            <td style={{ padding: '20px 16px' }}>
                                                <div style={{ fontSize: '14px', color: '#4A5568', marginBottom: '6px', fontWeight: '600' }}>
                                                    {promo.current_uses} / {promo.max_uses}
                                                </div>
                                                <div style={{ width: '100px', height: '6px', background: '#E2E8F0', borderRadius: '10px', overflow: 'hidden' }}>
                                                    <div style={{ width: `${usagePercent}%`, height: '100%', background: usagePercent >= 80 ? '#E53E3E' : '#48BB78', transition: 'width 0.3s' }} />
                                                </div>
                                            </td>
                                            <td style={{ padding: '20px 16px' }}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '14px', color: '#4A5568' }}>
                                                    <Calendar size={16} />
                                                    {new Date(promo.expiry_date).toLocaleDateString()}
                                                </div>
                                            </td>
                                            <td style={{ padding: '20px 16px' }}>
                                                <div style={{ display: 'inline-block', padding: '6px 14px', borderRadius: '50px', fontSize: '13px', fontWeight: '600', background: statusColors[status].bg, color: statusColors[status].text, textTransform: 'capitalize' }}>
                                                    {status}
                                                </div>
                                            </td>
                                            <td style={{ padding: '20px 16px', textAlign: 'center' }}>
                                                <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                                                    <button
                                                        onClick={() => handleDeletePromo(promo.promo_id)}
                                                        style={{ background: '#E53E3E', color: 'white', border: 'none', padding: '10px', borderRadius: '12px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                                                        title="Delete"
                                                    >
                                                        <Trash2 size={18} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>

            {/* Add/Edit Modal */}
            {showModal && (
                <>
                    <div onClick={() => setShowModal(false)} style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', zIndex: 999, backdropFilter: 'blur(4px)' }} />
                    <div style={{ position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', background: 'white', borderRadius: '25px', padding: '40px', maxWidth: '600px', width: '90%', maxHeight: '90vh', overflowY: 'auto', zIndex: 1000, boxShadow: '0 20px 60px rgba(0,0,0,0.3)', border: '4px solid #FFF9F0' }}>
                        <button onClick={() => setShowModal(false)} style={{ position: 'absolute', top: '16px', right: '16px', background: 'none', border: 'none', cursor: 'pointer', padding: '8px' }}>
                            <X size={24} color="#718096" />
                        </button>

                        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                            <div style={{ fontSize: '60px', marginBottom: '16px' }}>🎁</div>
                            <h3 style={{ fontSize: '28px', fontWeight: 'bold', color: '#2D3748', marginBottom: '12px' }}>
                                {modalMode === 'add' ? 'Create New Promotion' : 'Edit Promotion'}
                            </h3>
                            <p style={{ fontSize: '16px', color: '#718096' }}>
                                {modalMode === 'add' ? 'Add a new promo code for customers' : 'Update promotion details'}
                            </p>
                        </div>

                        <form onSubmit={handleSubmit}>
                            <div style={{ marginBottom: '24px' }}>
                                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#2D3748', marginBottom: '8px' }}>Promo Code *</label>
                                <input type="text" value={formData.code} onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })} placeholder="e.g., SAVE20" required style={{ width: '100%', padding: '14px 20px', borderRadius: '15px', border: '3px solid #E2E8F0', fontSize: '16px', fontFamily: 'Fredoka, sans-serif', outline: 'none' }} />
                            </div>

                            <div style={{ marginBottom: '24px' }}>
                                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#2D3748', marginBottom: '8px' }}>Discount Percentage *</label>
                                <input type="number" value={formData.discount_percentage} onChange={(e) => setFormData({ ...formData, discount_percentage: e.target.value })} placeholder="e.g., 20" min="1" max="100" required style={{ width: '100%', padding: '14px 20px', borderRadius: '15px', border: '3px solid #E2E8F0', fontSize: '16px', fontFamily: 'Fredoka, sans-serif', outline: 'none' }} />
                            </div>

                            <div style={{ marginBottom: '24px' }}>
                                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#2D3748', marginBottom: '8px' }}>Description *</label>
                                <textarea value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} placeholder="e.g., Get 20% off on all toys! Perfect for holiday shopping." required rows="3" style={{ width: '100%', padding: '14px 20px', borderRadius: '15px', border: '3px solid #E2E8F0', fontSize: '16px', fontFamily: 'Fredoka, sans-serif', outline: 'none', resize: 'vertical' }} />
                            </div>

                            <div style={{ marginBottom: '24px' }}>
                                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#2D3748', marginBottom: '8px' }}>Expiry Date *</label>
                                <input type="date" value={formData.expiry_date} onChange={(e) => setFormData({ ...formData, expiry_date: e.target.value })} min={new Date().toISOString().split('T')[0]} required style={{ width: '100%', padding: '14px 20px', borderRadius: '15px', border: '3px solid #E2E8F0', fontSize: '16px', fontFamily: 'Fredoka, sans-serif', outline: 'none' }} />
                            </div>

                            <div style={{ marginBottom: '24px' }}>
                                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#2D3748', marginBottom: '8px' }}>Maximum Uses *</label>
                                <input type="number" value={formData.max_uses} onChange={(e) => setFormData({ ...formData, max_uses: e.target.value })} placeholder="e.g., 100" min="1" required style={{ width: '100%', padding: '14px 20px', borderRadius: '15px', border: '3px solid #E2E8F0', fontSize: '16px', fontFamily: 'Fredoka, sans-serif', outline: 'none' }} />
                            </div>

                            <div style={{ marginBottom: '32px' }}>
                                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#2D3748', marginBottom: '8px' }}>Category *</label>
                                <select value={formData.category_id} onChange={(e) => setFormData({ ...formData, category_id: e.target.value })} required style={{ width: '100%', padding: '14px 20px', borderRadius: '15px', border: '3px solid #E2E8F0', fontSize: '16px', fontFamily: 'Fredoka, sans-serif', outline: 'none', background: 'white' }}>
                                    <option value="">Select a category</option>
                                    {categories.map(cat => (
                                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                                    ))}
                                </select>
                            </div>

                            <div style={{ display: 'flex', gap: '12px' }}>
                                <button type="button" onClick={() => setShowModal(false)} style={{ flex: 1, background: 'white', color: '#718096', border: '3px solid #E2E8F0', padding: '16px 32px', borderRadius: '50px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer', fontFamily: 'Fredoka, sans-serif' }}>
                                    Cancel
                                </button>
                                <button type="submit" disabled={loading} style={{ flex: 2, background: loading ? '#CBD5E0' : 'linear-gradient(135deg, #E53E3E, #FF6B47)', color: 'white', border: 'none', padding: '16px 32px', borderRadius: '50px', fontSize: '16px', fontWeight: 'bold', cursor: loading ? 'not-allowed' : 'pointer', boxShadow: loading ? 'none' : '0 6px 0px #C53030', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', fontFamily: 'Fredoka, sans-serif' }}>
                                    <Plus size={20} />
                                    {loading ? 'Saving...' : modalMode === 'add' ? 'Create Promotion' : 'Update Promotion'}
                                </button>
                            </div>
                        </form>
                    </div>
                </>
            )}
        </div>
    );
};

export default Promotions;
