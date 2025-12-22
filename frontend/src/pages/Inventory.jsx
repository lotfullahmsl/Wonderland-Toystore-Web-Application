import { Edit2, Lock, Package, Plus, Search, Trash2, Upload, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const Inventory = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { user, isAuthenticated, authLoading } = useAuth();

    // State for dynamic data from API
    const [categories, setCategories] = useState([]);
    const [suppliers, setSuppliers] = useState([]);
    const [toys, setToys] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterCategory, setFilterCategory] = useState('all');
    const [showModal, setShowModal] = useState(false);
    const [modalMode, setModalMode] = useState('add'); // 'add' or 'edit'
    const [selectedToy, setSelectedToy] = useState(null);
    const [showCsvModal, setShowCsvModal] = useState(false);
    const [csvFile, setCsvFile] = useState(null);
    const [importing, setImporting] = useState(false);
    const [showCategoryModal, setShowCategoryModal] = useState(false);
    const [categoryFormData, setCategoryFormData] = useState({
        name: '',
        description: ''
    });
    const [formData, setFormData] = useState({
        name: '',
        category_id: '',
        price: '',
        stock: '',
        image_url: '',
        preferred_supplier_id: '',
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

    // Fetch categories and toys on mount
    useEffect(() => {
        if (isAuthenticated && user?.role === 'admin') {
            fetchCategories();
            fetchToys();
        }
    }, [isAuthenticated, user]);

    const fetchCategories = async () => {
        try {
            const response = await api.get('/categories');
            setCategories(response.data.categories || []);
        } catch (error) {
            console.error('Failed to fetch categories:', error);
            alert('Failed to load categories');
        }
    };

    const fetchSuppliers = async () => {
        try {
            const response = await api.get('/suppliers');
            if (response.data.success) {
                setSuppliers(response.data.data.suppliers || []);
            }
        } catch (error) {
            console.error('Failed to fetch suppliers:', error);
        }
    };

    const fetchToys = async () => {
        setLoading(true);
        try {
            const response = await api.get('/inventory');
            setToys(response.data.data.toys || []);
        } catch (error) {
            console.error('Failed to fetch toys:', error);
            alert('Failed to load inventory');
        } finally {
            setLoading(false);
        }
    };

    // Filter toys
    const filteredToys = toys.filter(toy => {
        const matchesSearch = toy.name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = filterCategory === 'all' || toy.category_id === parseInt(filterCategory);
        return matchesSearch && matchesCategory;
    });

    const getCategoryName = (categoryId) => {
        const category = categories.find(c => c.category_id === categoryId);
        return category ? category.name : 'Unknown';
    };

    const handleAddToy = () => {
        setModalMode('add');
        setFormData({ name: '', category_id: '', price: '', stock: '', image_url: '', preferred_supplier_id: '', attributes: {} });
        fetchSuppliers(); // Load suppliers when opening modal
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
            preferred_supplier_id: toy.preferred_supplier_id || '',
            attributes: toy.attributes || {}
        });
        fetchSuppliers(); // Load suppliers when opening modal
        setShowModal(true);
    };

    const handleDeleteToy = async (toyId) => {
        if (window.confirm('Are you sure you want to delete this toy?')) {
            try {
                await api.delete(`/inventory/${toyId}`);
                alert('Toy deleted successfully!');
                fetchToys(); // Refresh the list
            } catch (error) {
                console.error('Failed to delete toy:', error);
                alert('Failed to delete toy. Please try again.');
            }
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const toyData = {
            name: formData.name,
            category_id: parseInt(formData.category_id),
            price: parseFloat(formData.price),
            stock: parseInt(formData.stock),
            image_url: formData.image_url || null,
            preferred_supplier_id: formData.preferred_supplier_id ? parseInt(formData.preferred_supplier_id) : null,
            attributes: formData.attributes
        };

        try {
            if (modalMode === 'add') {
                await api.post('/inventory', toyData);
                alert('Toy added successfully!');
            } else {
                await api.put(`/inventory/${selectedToy.toy_id}`, toyData);
                alert('Toy updated successfully!');
            }
            setShowModal(false);
            fetchToys(); // Refresh the list
        } catch (error) {
            console.error('Failed to save toy:', error);
            alert(`Failed to ${modalMode === 'add' ? 'add' : 'update'} toy. Please try again.`);
        }
    };

    const handleCsvImport = async () => {
        if (!csvFile) {
            alert('Please select a CSV file');
            return;
        }

        setImporting(true);
        const formData = new FormData();
        formData.append('file', csvFile);

        try {
            const response = await api.post('/inventory/import-csv', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            const result = response.data.data;

            // Close modal first
            setShowCsvModal(false);
            setCsvFile(null);
            setImporting(false);

            // Show success message
            alert(`✅ Import Complete!\n\nImported: ${result.imported} products\nSkipped: ${result.skipped} products${result.errors.length > 0 ? '\n\nFirst few errors:\n' + result.errors.join('\n') : ''}`);

            // Reload the page to show new products
            window.location.reload();

        } catch (error) {
            console.error('CSV import failed:', error);
            alert(`❌ Import failed: ${error.response?.data?.message || error.message}`);
            setImporting(false);
        }
    };

    const handleAddCategory = async (e) => {
        e.preventDefault();

        if (!categoryFormData.name.trim()) {
            alert('Category name is required');
            return;
        }

        try {
            const response = await api.post('/inventory/categories', {
                name: categoryFormData.name.trim(),
                description: categoryFormData.description.trim() || null
            });

            alert('✅ Category added successfully!');
            setShowCategoryModal(false);
            setCategoryFormData({ name: '', description: '' });
            fetchCategories(); // Refresh categories list
        } catch (error) {
            console.error('Failed to add category:', error);
            alert(`❌ Failed to add category: ${error.response?.data?.message || error.message}`);
        }
    };


    // Loading state
    if (authLoading || loading) {
        return (
            <div style={{ fontFamily: 'Fredoka, sans-serif', minHeight: '100vh', background: '#FFF5F5', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '48px', marginBottom: '20px' }}>⏳</div>
                    <p style={{ fontSize: '18px', color: '#666' }}>Loading inventory...</p>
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
                    <div style={{ display: 'flex', gap: '15px' }}>
                        <button
                            onClick={() => setShowCategoryModal(true)}
                            style={{
                                padding: '15px 30px',
                                background: 'linear-gradient(135deg, #805AD5, #9F7AEA)',
                                color: 'white',
                                border: 'none',
                                borderRadius: '50px',
                                fontSize: '16px',
                                fontWeight: 'bold',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '10px',
                                boxShadow: '0 5px 15px rgba(128, 90, 213, 0.3)',
                                transition: 'all 0.3s'
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                            <Plus size={20} />
                            Add Category
                        </button>
                        <button
                            onClick={() => setShowCsvModal(true)}
                            style={{
                                padding: '15px 30px',
                                background: 'linear-gradient(135deg, #38A169, #48BB78)',
                                color: 'white',
                                border: 'none',
                                borderRadius: '50px',
                                fontSize: '16px',
                                fontWeight: 'bold',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '10px',
                                boxShadow: '0 5px 15px rgba(56, 161, 105, 0.3)',
                                transition: 'all 0.3s'
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                            <Upload size={20} />
                            Import from CSV
                        </button>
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
                                <option key={cat.category_id} value={cat.category_id}>{cat.name}</option>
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
                                            <option key={cat.category_id} value={cat.category_id}>{cat.name}</option>
                                        ))}
                                    </select>
                                </div>

                                {/* Preferred Supplier */}
                                <div style={{ marginBottom: '20px' }}>
                                    <label style={{ display: 'block', fontSize: '16px', fontWeight: '600', color: '#333', marginBottom: '8px' }}>
                                        Preferred Supplier (Optional)
                                    </label>
                                    <select
                                        value={formData.preferred_supplier_id}
                                        onChange={(e) => setFormData({ ...formData, preferred_supplier_id: e.target.value })}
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
                                        <option value="">No preferred supplier</option>
                                        {suppliers.map(supplier => (
                                            <option key={supplier.supplier_id} value={supplier.supplier_id}>
                                                {supplier.name}
                                            </option>
                                        ))}
                                    </select>
                                    <p style={{ fontSize: '12px', color: '#999', marginTop: '5px' }}>
                                        This supplier will be auto-selected when creating purchase orders
                                    </p>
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

                {/* CSV Import Modal */}
                {showCsvModal && (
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
                            position: 'relative',
                            boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
                        }}>
                            <button
                                onClick={() => {
                                    setShowCsvModal(false);
                                    setCsvFile(null);
                                }}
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

                            <h2 style={{ fontSize: '32px', fontWeight: 'bold', color: '#38A169', marginBottom: '10px' }}>
                                📦 Import Products from CSV
                            </h2>
                            <p style={{ fontSize: '14px', color: '#666', marginBottom: '30px' }}>
                                Upload a CSV file to bulk import products into your inventory
                            </p>

                            {/* CSV Format Info */}
                            <div style={{
                                background: '#F0FFF4',
                                border: '2px solid #38A169',
                                borderRadius: '15px',
                                padding: '20px',
                                marginBottom: '25px'
                            }}>
                                <h3 style={{ fontSize: '16px', fontWeight: 'bold', color: '#38A169', marginBottom: '10px' }}>
                                    📋 Required CSV Columns:
                                </h3>
                                <ul style={{ fontSize: '14px', color: '#666', lineHeight: '1.8', paddingLeft: '20px' }}>
                                    <li><strong>name</strong> - Product name</li>
                                    <li><strong>description</strong> - Product description</li>
                                    <li><strong>price</strong> - Price in dollars (e.g., 24.99)</li>
                                    <li><strong>stock_quantity</strong> - Number in stock</li>
                                    <li><strong>category_id</strong> - Category (1-5)</li>
                                    <li><strong>age_group</strong> - Age range (e.g., "3-5")</li>
                                    <li><strong>brand</strong> - Brand name</li>
                                    <li><strong>image_url</strong> - Image URL (optional)</li>
                                    <li><strong>average_rating</strong> - Rating 0-5 (optional)</li>
                                    <li><strong>review_count</strong> - Number of reviews (optional)</li>
                                </ul>
                            </div>

                            {/* File Input */}
                            <div style={{ marginBottom: '25px' }}>
                                <label style={{
                                    display: 'block',
                                    fontSize: '16px',
                                    fontWeight: '600',
                                    color: '#333',
                                    marginBottom: '10px'
                                }}>
                                    Select CSV File
                                </label>
                                <input
                                    type="file"
                                    accept=".csv"
                                    onChange={(e) => setCsvFile(e.target.files[0])}
                                    style={{
                                        width: '100%',
                                        padding: '12px 15px',
                                        fontSize: '16px',
                                        border: '2px solid #E5E7EB',
                                        borderRadius: '12px',
                                        outline: 'none',
                                        fontFamily: 'Fredoka, sans-serif',
                                        cursor: 'pointer'
                                    }}
                                />
                                {csvFile && (
                                    <p style={{ fontSize: '14px', color: '#38A169', marginTop: '8px' }}>
                                        ✓ Selected: {csvFile.name}
                                    </p>
                                )}
                            </div>

                            {/* Action Buttons */}
                            <div style={{ display: 'flex', gap: '15px', justifyContent: 'flex-end' }}>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowCsvModal(false);
                                        setCsvFile(null);
                                    }}
                                    style={{
                                        padding: '12px 30px',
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
                                <button
                                    onClick={handleCsvImport}
                                    disabled={!csvFile || importing}
                                    style={{
                                        padding: '12px 30px',
                                        background: importing ? '#9CA3AF' : 'linear-gradient(135deg, #38A169, #48BB78)',
                                        color: 'white',
                                        border: 'none',
                                        borderRadius: '50px',
                                        fontSize: '16px',
                                        fontWeight: 'bold',
                                        cursor: importing || !csvFile ? 'not-allowed' : 'pointer',
                                        transition: 'all 0.3s',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '10px'
                                    }}>
                                    {importing ? (
                                        <>
                                            <div style={{
                                                width: '16px',
                                                height: '16px',
                                                border: '2px solid white',
                                                borderTop: '2px solid transparent',
                                                borderRadius: '50%',
                                                animation: 'spin 1s linear infinite'
                                            }} />
                                            Importing...
                                        </>
                                    ) : (
                                        <>
                                            <Upload size={20} />
                                            Upload & Import
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Add Category Modal */}
                {showCategoryModal && (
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
                            maxWidth: '500px',
                            width: '100%',
                            position: 'relative',
                            boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
                        }}>
                            <button
                                onClick={() => {
                                    setShowCategoryModal(false);
                                    setCategoryFormData({ name: '', description: '' });
                                }}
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

                            <h2 style={{ fontSize: '32px', fontWeight: 'bold', color: '#805AD5', marginBottom: '10px' }}>
                                📁 Add New Category
                            </h2>
                            <p style={{ fontSize: '14px', color: '#666', marginBottom: '30px' }}>
                                Create a new product category for your inventory
                            </p>

                            <form onSubmit={handleAddCategory}>
                                {/* Category Name */}
                                <div style={{ marginBottom: '20px' }}>
                                    <label style={{ display: 'block', fontSize: '16px', fontWeight: '600', color: '#333', marginBottom: '8px' }}>
                                        Category Name *
                                    </label>
                                    <input
                                        type="text"
                                        value={categoryFormData.name}
                                        onChange={(e) => setCategoryFormData({ ...categoryFormData, name: e.target.value })}
                                        required
                                        placeholder="e.g., Educational Toys"
                                        style={{
                                            width: '100%',
                                            padding: '12px 15px',
                                            fontSize: '16px',
                                            border: '2px solid #E5E7EB',
                                            borderRadius: '12px',
                                            outline: 'none',
                                            fontFamily: 'Fredoka, sans-serif'
                                        }}
                                    />
                                </div>

                                {/* Category Description */}
                                <div style={{ marginBottom: '25px' }}>
                                    <label style={{ display: 'block', fontSize: '16px', fontWeight: '600', color: '#333', marginBottom: '8px' }}>
                                        Description (Optional)
                                    </label>
                                    <textarea
                                        value={categoryFormData.description}
                                        onChange={(e) => setCategoryFormData({ ...categoryFormData, description: e.target.value })}
                                        placeholder="Brief description of this category..."
                                        rows="3"
                                        style={{
                                            width: '100%',
                                            padding: '12px 15px',
                                            fontSize: '16px',
                                            border: '2px solid #E5E7EB',
                                            borderRadius: '12px',
                                            outline: 'none',
                                            fontFamily: 'Fredoka, sans-serif',
                                            resize: 'vertical'
                                        }}
                                    />
                                </div>

                                {/* Action Buttons */}
                                <div style={{ display: 'flex', gap: '15px', justifyContent: 'flex-end' }}>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setShowCategoryModal(false);
                                            setCategoryFormData({ name: '', description: '' });
                                        }}
                                        style={{
                                            padding: '12px 30px',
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
                                    <button
                                        type="submit"
                                        style={{
                                            padding: '12px 30px',
                                            background: 'linear-gradient(135deg, #805AD5, #9F7AEA)',
                                            color: 'white',
                                            border: 'none',
                                            borderRadius: '50px',
                                            fontSize: '16px',
                                            fontWeight: 'bold',
                                            cursor: 'pointer',
                                            transition: 'all 0.3s',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '10px'
                                        }}>
                                        <Plus size={20} />
                                        Add Category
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
