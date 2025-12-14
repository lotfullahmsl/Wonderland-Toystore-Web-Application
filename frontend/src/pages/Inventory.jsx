import { Edit2, Lock, Package, Plus, Search, Trash2, Upload, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Inventory = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { user, isAuthenticated, authLoading } = useAuth();

    // Mock categories data
    const categories = [
        { id: 1, name: 'Electronic Toys' },
        { id: 2, name: 'Plush Toys' },
        { id: 3, name: 'Board Games' },
        { id: 4, name: 'Action Figures' },
        { id: 5, name: 'Building Toys' },
        { id: 6, name: 'Dolls' },
        { id: 7, name: 'Vehicles' },
        { id: 8, name: 'Art & Crafts' }
    ];

    // Mock toys data
    const [toys, setToys] = useState([
        { toy_id: 1, name: 'LEGO Star Wars Set', category_id: 5, price: 89.99, stock: 25, image_url: null, attributes: { pieces: 500, age: '8+' } },
        { toy_id: 2, name: 'Barbie Dreamhouse', category_id: 6, price: 199.99, stock: 8, image_url: null, attributes: { height: '3ft', rooms: 8 } },
        { toy_id: 3, name: 'Hot Wheels Track Set', category_id: 7, price: 49.99, stock: 15, image_url: null, attributes: { tracks: 20, cars: 5 } },
        { toy_id: 4, name: 'Nerf Elite Blaster', category_id: 4, price: 34.99, stock: 4, image_url: null, attributes: { range: '90ft', darts: 12 } },
        { toy_id: 5, name: 'Teddy Bear Plush', category_id: 2, price: 24.99, stock: 50, image_url: null, attributes: { size: 'Medium', material: 'Soft Cotton' } }
    ]);

    const [searchTerm, setSearchTerm] = useState('');
    const [filterCategory, setFilterCategory] = useState('all');
    const [showModal, setShowModal] = useState(false);
    const [modalMode, setModalMode] = useState('add'); // 'add' or 'edit'
    const [selectedToy, setSelectedToy] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        category_id: '',
        price: '',
        stock: '',
        image_url: '',
        attributes: {}
    });


    // Auth check
    useEffect(() => {
        if (!authLoading) {
            if (!isAuthenticated) {
                navigate('/login', { state: { from: location.pathname } });
            }
        }
    }, [isAuthenticated, authLoading, navigate, location]);

    // Filter toys
    const filteredToys = toys.filter(toy => {
        const matchesSearch = toy.name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = filterCategory === 'all' || toy.category_id === parseInt(filterCategory);
        return matchesSearch && matchesCategory;
    });

    const getCategoryName = (categoryId) => {
        const category = categories.find(c => c.id === categoryId);
        return category ? category.name : 'Unknown';
    };

    const handleAddToy = () => {
        setModalMode('add');
        setFormData({ name: '', category_id: '', price: '', stock: '', image_url: '', attributes: {} });
        setShowModal(true);
    };

    const handleEditToy = (toy) => {
        setModalMode('edit');
        setSelectedToy(toy);
        setFormData({
            name: toy.name,
            category_id: toy.category_id,
            price: toy.price,
            stock: toy.stock,
            image_url: toy.image_url || '',
            attributes: toy.attributes || {}
        });
        setShowModal(true);
    };

    const handleDeleteToy = (toyId) => {
        if (window.confirm('Are you sure you want to delete this toy?')) {
            setToys(toys.filter(t => t.toy_id !== toyId));
            alert('Toy deleted successfully!');
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (modalMode === 'add') {
            const newToy = {
                toy_id: toys.length + 1,
                ...formData,
                price: parseFloat(formData.price),
                stock: parseInt(formData.stock),
                category_id: parseInt(formData.category_id)
            };
            setToys([...toys, newToy]);
            alert('Toy added successfully!');
        } else {
            setToys(toys.map(t => t.toy_id === selectedToy.toy_id ? {
                ...t,
                ...formData,
                price: parseFloat(formData.price),
                stock: parseInt(formData.stock),
                category_id: parseInt(formData.category_id)
            } : t));
            alert('Toy updated successfully!');
        }

        setShowModal(false);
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
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
                    <div>
                        <h1 style={{ fontSize: '36px', fontWeight: 'bold', color: '#E53E3E', marginBottom: '10px' }}>
                            Inventory Management
                        </h1>
                        <p style={{ fontSize: '16px', color: '#666' }}>
                            Manage your toy inventory, stock levels, and categories
                        </p>
                    </div>
                    <button
                        onClick={handleAddToy}
                        style={{
                            padding: '15px 30px',
                            background: 'linear-gradient(135deg, #E53E3E, #FF6B47)',
                            color: 'white',
                            border: 'none',
                            borderRadius: '50px',
                            fontSize: '16px',
                            fontWeight: 'bold',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                            boxShadow: '0 5px 15px rgba(229, 62, 62, 0.3)',
                            transition: 'all 0.3s'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                        onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                        <Plus size={20} />
                        Add New Toy
                    </button>
                </div>


                {/* Filters */}
                <div style={{ background: 'white', padding: '25px', borderRadius: '20px', boxShadow: '0 5px 20px rgba(0,0,0,0.1)', marginBottom: '30px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
                        {/* Search */}
                        <div style={{ position: 'relative' }}>
                            <Search size={20} color="#999" style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)' }} />
                            <input
                                type="text"
                                placeholder="Search toys..."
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

                        {/* Category Filter */}
                        <select
                            value={filterCategory}
                            onChange={(e) => setFilterCategory(e.target.value)}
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
                            <option value="all">All Categories</option>
                            {categories.map(cat => (
                                <option key={cat.id} value={cat.id}>{cat.name}</option>
                            ))}
                        </select>

                        {/* Stats */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', padding: '0 20px' }}>
                            <div>
                                <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#E53E3E' }}>{toys.length}</div>
                                <div style={{ fontSize: '14px', color: '#666' }}>Total Toys</div>
                            </div>
                            <div style={{ width: '2px', height: '40px', background: '#FFE5E5' }} />
                            <div>
                                <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#DD6B20' }}>
                                    {toys.filter(t => t.stock < 10).length}
                                </div>
                                <div style={{ fontSize: '14px', color: '#666' }}>Low Stock</div>
                            </div>
                        </div>
                    </div>
                </div>


                {/* Toys Table */}
                <div style={{ background: 'white', borderRadius: '20px', boxShadow: '0 5px 20px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead>
                                <tr style={{ background: 'linear-gradient(135deg, #E53E3E, #FF6B47)', color: 'white' }}>
                                    <th style={{ padding: '20px', textAlign: 'left', fontSize: '16px', fontWeight: 'bold' }}>ID</th>
                                    <th style={{ padding: '20px', textAlign: 'left', fontSize: '16px', fontWeight: 'bold' }}>Toy Name</th>
                                    <th style={{ padding: '20px', textAlign: 'left', fontSize: '16px', fontWeight: 'bold' }}>Category</th>
                                    <th style={{ padding: '20px', textAlign: 'left', fontSize: '16px', fontWeight: 'bold' }}>Price</th>
                                    <th style={{ padding: '20px', textAlign: 'left', fontSize: '16px', fontWeight: 'bold' }}>Stock</th>
                                    <th style={{ padding: '20px', textAlign: 'left', fontSize: '16px', fontWeight: 'bold' }}>Status</th>
                                    <th style={{ padding: '20px', textAlign: 'center', fontSize: '16px', fontWeight: 'bold' }}>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredToys.length === 0 ? (
                                    <tr>
                                        <td colSpan="7" style={{ padding: '60px', textAlign: 'center' }}>
                                            <Package size={60} color="#E53E3E" style={{ marginBottom: '20px' }} />
                                            <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#333', marginBottom: '10px' }}>
                                                No toys found
                                            </div>
                                            <div style={{ fontSize: '16px', color: '#666' }}>
                                                Try adjusting your search or filters
                                            </div>
                                        </td>
                                    </tr>
                                ) : (
                                    filteredToys.map((toy, index) => (
                                        <tr key={toy.toy_id} style={{
                                            background: index % 2 === 0 ? '#FFF9F0' : 'white',
                                            transition: 'all 0.3s'
                                        }}
                                            onMouseEnter={(e) => e.currentTarget.style.background = '#FFE8CC'}
                                            onMouseLeave={(e) => e.currentTarget.style.background = index % 2 === 0 ? '#FFF9F0' : 'white'}>
                                            <td style={{ padding: '20px', fontSize: '16px', fontWeight: 'bold', color: '#666' }}>
                                                #{toy.toy_id}
                                            </td>
                                            <td style={{ padding: '20px', fontSize: '16px', fontWeight: 'bold', color: '#333' }}>
                                                {toy.name}
                                            </td>
                                            <td style={{ padding: '20px', fontSize: '14px', color: '#666' }}>
                                                {getCategoryName(toy.category_id)}
                                            </td>
                                            <td style={{ padding: '20px', fontSize: '16px', fontWeight: 'bold', color: '#38A169' }}>
                                                ${toy.price.toFixed(2)}
                                            </td>
                                            <td style={{ padding: '20px', fontSize: '16px', fontWeight: 'bold', color: toy.stock < 10 ? '#E53E3E' : '#333' }}>
                                                {toy.stock}
                                            </td>
                                            <td style={{ padding: '20px' }}>
                                                <span style={{
                                                    padding: '6px 14px',
                                                    fontSize: '12px',
                                                    fontWeight: 'bold',
                                                    color: 'white',
                                                    background: toy.stock === 0 ? '#E53E3E' : toy.stock < 10 ? '#DD6B20' : '#48BB78',
                                                    borderRadius: '20px'
                                                }}>
                                                    {toy.stock === 0 ? 'Out of Stock' : toy.stock < 10 ? 'Low Stock' : 'In Stock'}
                                                </span>
                                            </td>
                                            <td style={{ padding: '20px', textAlign: 'center' }}>
                                                <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
                                                    <button
                                                        onClick={() => handleEditToy(toy)}
                                                        style={{
                                                            padding: '8px 12px',
                                                            background: '#3182CE',
                                                            color: 'white',
                                                            border: 'none',
                                                            borderRadius: '10px',
                                                            cursor: 'pointer',
                                                            display: 'flex',
                                                            alignItems: 'center',
                                                            gap: '5px',
                                                            fontSize: '14px',
                                                            fontWeight: 'bold',
                                                            transition: 'all 0.3s'
                                                        }}
                                                        onMouseEnter={(e) => e.currentTarget.style.background = '#2C5282'}
                                                        onMouseLeave={(e) => e.currentTarget.style.background = '#3182CE'}>
                                                        <Edit2 size={16} />
                                                        Edit
                                                    </button>
                                                    <button
                                                        onClick={() => handleDeleteToy(toy.toy_id)}
                                                        style={{
                                                            padding: '8px 12px',
                                                            background: '#E53E3E',
                                                            color: 'white',
                                                            border: 'none',
                                                            borderRadius: '10px',
                                                            cursor: 'pointer',
                                                            display: 'flex',
                                                            alignItems: 'center',
                                                            gap: '5px',
                                                            fontSize: '14px',
                                                            fontWeight: 'bold',
                                                            transition: 'all 0.3s'
                                                        }}
                                                        onMouseEnter={(e) => e.currentTarget.style.background = '#C53030'}
                                                        onMouseLeave={(e) => e.currentTarget.style.background = '#E53E3E'}>
                                                        <Trash2 size={16} />
                                                        Delete
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>


                {/* Add/Edit Modal */}
                {showModal && (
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
                            maxWidth: '600px',
                            width: '100%',
                            maxHeight: '90vh',
                            overflowY: 'auto',
                            position: 'relative',
                            boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
                        }}>
                            <button
                                onClick={() => setShowModal(false)}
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
                                onMouseEnter={(e) => e.currentTarget.style.background = '#E53E3E'}
                                onMouseLeave={(e) => e.currentTarget.style.background = '#FFE5E5'}>
                                <X size={20} color="#E53E3E" />
                            </button>

                            <h2 style={{ fontSize: '32px', fontWeight: 'bold', color: '#E53E3E', marginBottom: '30px' }}>
                                {modalMode === 'add' ? 'Add New Toy' : 'Edit Toy'}
                            </h2>

                            <form onSubmit={handleSubmit}>
                                {/* Toy Name */}
                                <div style={{ marginBottom: '20px' }}>
                                    <label style={{ display: 'block', fontSize: '16px', fontWeight: '600', color: '#333', marginBottom: '8px' }}>
                                        Toy Name *
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        required
                                        placeholder="e.g., LEGO Star Wars Set"
                                        style={{
                                            width: '100%',
                                            padding: '12px 15px',
                                            fontSize: '16px',
                                            border: '2px solid #FFE5E5',
                                            borderRadius: '12px',
                                            outline: 'none',
                                            fontFamily: 'Fredoka, sans-serif'
                                        }}
                                    />
                                </div>

                                {/* Category */}
                                <div style={{ marginBottom: '20px' }}>
                                    <label style={{ display: 'block', fontSize: '16px', fontWeight: '600', color: '#333', marginBottom: '8px' }}>
                                        Category *
                                    </label>
                                    <select
                                        value={formData.category_id}
                                        onChange={(e) => setFormData({ ...formData, category_id: e.target.value })}
                                        required
                                        style={{
                                            width: '100%',
                                            padding: '12px 15px',
                                            fontSize: '16px',
                                            border: '2px solid #FFE5E5',
                                            borderRadius: '12px',
                                            outline: 'none',
                                            fontFamily: 'Fredoka, sans-serif',
                                            cursor: 'pointer'
                                        }}>
                                        <option value="">Select a category</option>
                                        {categories.map(cat => (
                                            <option key={cat.id} value={cat.id}>{cat.name}</option>
                                        ))}
                                    </select>
                                </div>


                                {/* Price and Stock */}
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
                                    <div>
                                        <label style={{ display: 'block', fontSize: '16px', fontWeight: '600', color: '#333', marginBottom: '8px' }}>
                                            Price ($) *
                                        </label>
                                        <input
                                            type="number"
                                            step="0.01"
                                            min="0"
                                            value={formData.price}
                                            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                            required
                                            placeholder="0.00"
                                            style={{
                                                width: '100%',
                                                padding: '12px 15px',
                                                fontSize: '16px',
                                                border: '2px solid #FFE5E5',
                                                borderRadius: '12px',
                                                outline: 'none',
                                                fontFamily: 'Fredoka, sans-serif'
                                            }}
                                        />
                                    </div>
                                    <div>
                                        <label style={{ display: 'block', fontSize: '16px', fontWeight: '600', color: '#333', marginBottom: '8px' }}>
                                            Stock Quantity *
                                        </label>
                                        <input
                                            type="number"
                                            min="0"
                                            value={formData.stock}
                                            onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                                            required
                                            placeholder="0"
                                            style={{
                                                width: '100%',
                                                padding: '12px 15px',
                                                fontSize: '16px',
                                                border: '2px solid #FFE5E5',
                                                borderRadius: '12px',
                                                outline: 'none',
                                                fontFamily: 'Fredoka, sans-serif'
                                            }}
                                        />
                                    </div>
                                </div>

                                {/* Image URL */}
                                <div style={{ marginBottom: '20px' }}>
                                    <label style={{ display: 'block', fontSize: '16px', fontWeight: '600', color: '#333', marginBottom: '8px' }}>
                                        Image URL (Optional)
                                    </label>
                                    <div style={{ display: 'flex', gap: '10px' }}>
                                        <input
                                            type="text"
                                            value={formData.image_url}
                                            onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                                            placeholder="https://example.com/image.jpg"
                                            style={{
                                                flex: 1,
                                                padding: '12px 15px',
                                                fontSize: '16px',
                                                border: '2px solid #FFE5E5',
                                                borderRadius: '12px',
                                                outline: 'none',
                                                fontFamily: 'Fredoka, sans-serif'
                                            }}
                                        />
                                        <button
                                            type="button"
                                            style={{
                                                padding: '12px 20px',
                                                background: '#3182CE',
                                                color: 'white',
                                                border: 'none',
                                                borderRadius: '12px',
                                                cursor: 'pointer',
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '8px',
                                                fontWeight: 'bold'
                                            }}>
                                            <Upload size={18} />
                                            Upload
                                        </button>
                                    </div>
                                    <p style={{ fontSize: '12px', color: '#999', marginTop: '5px' }}>
                                        Max file size: 5MB (JPG, PNG)
                                    </p>
                                </div>


                                {/* Attributes (JSON) */}
                                <div style={{ marginBottom: '30px' }}>
                                    <label style={{ display: 'block', fontSize: '16px', fontWeight: '600', color: '#333', marginBottom: '8px' }}>
                                        Additional Attributes (Optional)
                                    </label>
                                    <div style={{ background: '#FFF9F0', padding: '15px', borderRadius: '12px', border: '2px solid #FFE5E5' }}>
                                        <p style={{ fontSize: '14px', color: '#666', marginBottom: '10px' }}>
                                            Category-specific attributes (e.g., for Electronic Toys: voltage, battery life)
                                        </p>
                                        <textarea
                                            value={JSON.stringify(formData.attributes, null, 2)}
                                            onChange={(e) => {
                                                try {
                                                    setFormData({ ...formData, attributes: JSON.parse(e.target.value) });
                                                } catch (err) {
                                                    // Invalid JSON, keep as is
                                                }
                                            }}
                                            placeholder='{"age": "8+", "pieces": 500}'
                                            rows="4"
                                            style={{
                                                width: '100%',
                                                padding: '12px 15px',
                                                fontSize: '14px',
                                                border: '2px solid #FFE5E5',
                                                borderRadius: '12px',
                                                outline: 'none',
                                                fontFamily: 'monospace',
                                                resize: 'vertical'
                                            }}
                                        />
                                    </div>
                                </div>

                                {/* Submit Buttons */}
                                <div style={{ display: 'flex', gap: '15px' }}>
                                    <button
                                        type="submit"
                                        style={{
                                            flex: 1,
                                            padding: '15px',
                                            background: 'linear-gradient(135deg, #E53E3E, #FF6B47)',
                                            color: 'white',
                                            border: 'none',
                                            borderRadius: '50px',
                                            fontSize: '16px',
                                            fontWeight: 'bold',
                                            cursor: 'pointer',
                                            transition: 'all 0.3s',
                                            boxShadow: '0 5px 15px rgba(229, 62, 62, 0.3)'
                                        }}
                                        onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                                        onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                                        {modalMode === 'add' ? 'Add Toy' : 'Update Toy'}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setShowModal(false)}
                                        style={{
                                            flex: 1,
                                            padding: '15px',
                                            background: 'white',
                                            color: '#666',
                                            border: '2px solid #E5E7EB',
                                            borderRadius: '50px',
                                            fontSize: '16px',
                                            fontWeight: 'bold',
                                            cursor: 'pointer',
                                            transition: 'all 0.3s'
                                        }}
                                        onMouseEnter={(e) => e.currentTarget.style.background = '#F3F4F6'}
                                        onMouseLeave={(e) => e.currentTarget.style.background = 'white'}>
                                        Cancel
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Inventory;
