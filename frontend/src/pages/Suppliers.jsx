import { Building2, Edit2, Lock, Mail, Package, Phone, Plus, Search, Trash2, Truck, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const Suppliers = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { user, isAuthenticated, authLoading } = useAuth();

    // State for suppliers and purchase orders (from backend)
    const [suppliers, setSuppliers] = useState([]);
    const [purchaseOrders, setPurchaseOrders] = useState([]);
    const [loading, setLoading] = useState(true);


    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');
    const [activeTab, setActiveTab] = useState('suppliers'); // 'suppliers' or 'purchase-orders'
    const [showModal, setShowModal] = useState(false);
    const [modalMode, setModalMode] = useState('add');
    const [selectedSupplier, setSelectedSupplier] = useState(null);
    const [showPOModal, setShowPOModal] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        contact_person: '',
        email: '',
        phone: '',
        address: ''
    });
    const [poFormData, setPOFormData] = useState({
        supplier_id: '',
        toy_id: '',
        quantity_ordered: '',
        unit_cost: '',
        expected_delivery_date: '',
        notes: ''
    });
    const [toys, setToys] = useState([]);

    // Auth check and fetch data
    useEffect(() => {
        if (!authLoading) {
            if (!isAuthenticated) {
                navigate('/login', { state: { from: location.pathname } });
            } else if (user?.role === 'admin') {
                fetchSuppliers();
                fetchPurchaseOrders();
            }
        }
    }, [isAuthenticated, authLoading, navigate, location, user]);

    // Fetch suppliers from backend
    const fetchSuppliers = async () => {
        try {
            const response = await api.get('/suppliers');
            if (response.data.success) {
                setSuppliers(response.data.data.suppliers || []);
            }
        } catch (error) {
            console.error('Error fetching suppliers:', error);
            alert('Failed to load suppliers');
        } finally {
            setLoading(false);
        }
    };

    // Fetch purchase orders from backend
    const fetchPurchaseOrders = async () => {
        try {
            const response = await api.get('/purchase-orders');
            if (response.data.success) {
                setPurchaseOrders(response.data.data.purchase_orders || []);
            }
        } catch (error) {
            console.error('Error fetching purchase orders:', error);
        }
    };

    // Fetch toys for PO form
    const fetchToys = async () => {
        try {
            const response = await api.get('/inventory');
            if (response.data.success) {
                // Handle both response formats: data.toys or data directly
                const toysData = response.data.data?.toys || response.data.data || [];
                setToys(Array.isArray(toysData) ? toysData : []);
            }
        } catch (error) {
            console.error('Error fetching toys:', error);
            setToys([]); // Set empty array on error
        }
    };

    // Filter suppliers
    const filteredSuppliers = suppliers.filter(supplier => {
        const matchesSearch =
            supplier.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            supplier.contact_person.toLowerCase().includes(searchTerm.toLowerCase()) ||
            supplier.email.toLowerCase().includes(searchTerm.toLowerCase());
        // Backend doesn't have status field, so show all for now
        return matchesSearch;
    });

    // Get status color
    const getStatusColor = (status) => {
        switch (status) {
            case 'received': return '#4CAF50';
            case 'approved': return '#2196F3';
            case 'pending': return '#FF9800';
            case 'cancelled': return '#E53E3E';
            case 'active': return '#4CAF50';
            case 'inactive': return '#999';
            default: return '#666';
        }
    };

    // Handle add supplier
    const handleAddSupplier = () => {
        setModalMode('add');
        setFormData({ name: '', contact_person: '', email: '', phone: '', address: '' });
        setShowModal(true);
    };

    // Handle edit supplier
    const handleEditSupplier = (supplier) => {
        setModalMode('edit');
        setSelectedSupplier(supplier);
        setFormData({
            name: supplier.name,
            contact_person: supplier.contact_person,
            email: supplier.email,
            phone: supplier.phone,
            address: supplier.address
        });
        setShowModal(true);
    };

    // Handle delete supplier
    const handleDeleteSupplier = async (supplierId) => {
        if (window.confirm('Are you sure you want to delete this supplier? This action cannot be undone.')) {
            try {
                const response = await api.delete(`/suppliers/${supplierId}`);
                if (response.data.success) {
                    alert('Supplier deleted successfully!');
                    fetchSuppliers(); // Refresh list
                }
            } catch (error) {
                console.error('Error deleting supplier:', error);
                alert(error.response?.data?.message || 'Failed to delete supplier. Supplier may have existing purchase orders.');
            }
        }
    };

    // Handle submit
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            if (modalMode === 'add') {
                // Create new supplier via API
                const response = await api.post('/suppliers', formData);
                if (response.data.success) {
                    alert('Supplier added successfully!');
                    fetchSuppliers(); // Refresh list
                }
            } else {
                // Update existing supplier via API
                const response = await api.put(`/suppliers/${selectedSupplier.supplier_id}`, formData);
                if (response.data.success) {
                    alert('Supplier updated successfully!');
                    fetchSuppliers(); // Refresh list
                }
            }
            setShowModal(false);
        } catch (error) {
            console.error('Error saving supplier:', error);
            alert(error.response?.data?.message || 'Failed to save supplier');
        } finally {
            setLoading(false);
        }
    };

    // Handle create purchase order
    const handleCreatePO = () => {
        fetchToys(); // Load toys when opening modal
        setPOFormData({
            supplier_id: '',
            toy_id: '',
            quantity_ordered: '',
            unit_cost: '',
            expected_delivery_date: '',
            notes: ''
        });
        setShowPOModal(true);
    };

    // Handle PO form submit
    const handlePOSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await api.post('/purchase-orders', {
                ...poFormData,
                supplier_id: parseInt(poFormData.supplier_id),
                toy_id: parseInt(poFormData.toy_id),
                quantity_ordered: parseInt(poFormData.quantity_ordered),
                unit_cost: parseFloat(poFormData.unit_cost)
            });

            if (response.data.success) {
                alert('Purchase Order created successfully!');
                fetchPurchaseOrders(); // Refresh list
                setShowPOModal(false);
            }
        } catch (error) {
            console.error('Error creating PO:', error);
            alert(error.response?.data?.message || 'Failed to create purchase order');
        } finally {
            setLoading(false);
        }
    };

    // Handle auto-generate POs
    const handleAutoGeneratePOs = async () => {
        if (!window.confirm('Auto-generate purchase orders for all low-stock toys?')) return;

        setLoading(true);
        try {
            const response = await api.post('/purchase-orders/auto-generate', {
                low_stock_threshold: 10,
                target_stock: 50
            });

            if (response.data.success) {
                const pos = response.data.data;
                alert(`Successfully created ${pos.length} purchase orders for low-stock toys!`);
                fetchPurchaseOrders(); // Refresh list
            }
        } catch (error) {
            console.error('Error auto-generating POs:', error);
            alert(error.response?.data?.message || 'Failed to auto-generate purchase orders');
        } finally {
            setLoading(false);
        }
    };

    // Handle PO status update
    const handleUpdatePOStatus = async (poId, newStatus, toyName, quantityOrdered) => {
        const statusMessages = {
            'approved': 'Approve this purchase order?',
            'received': `Mark as received? This will add ${quantityOrdered} units of "${toyName}" to inventory.`,
            'cancelled': 'Cancel this purchase order?'
        };

        if (!window.confirm(statusMessages[newStatus] || 'Update status?')) return;

        setLoading(true);
        try {
            const response = await api.put(`/purchase-orders/${poId}/status`, {
                status: newStatus
            });

            if (response.data.success) {
                if (newStatus === 'received') {
                    alert(`✅ Purchase order received! ${quantityOrdered} units added to inventory.`);
                } else {
                    alert(`Status updated to ${newStatus}!`);
                }
                fetchPurchaseOrders(); // Refresh list
            }
        } catch (error) {
            console.error('Error updating PO status:', error);
            alert(error.response?.data?.message || 'Failed to update status');
        } finally {
            setLoading(false);
        }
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
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px', flexWrap: 'wrap', gap: '20px' }}>
                    <div>
                        <h1 style={{ fontSize: '36px', fontWeight: 'bold', color: '#E53E3E', marginBottom: '10px' }}>
                            Supplier Management
                        </h1>
                        <p style={{ fontSize: '16px', color: '#666' }}>
                            Manage suppliers, purchase orders, and reorder inventory
                        </p>
                    </div>
                    <div style={{ display: 'flex', gap: '10px' }}>
                        <button
                            onClick={handleAddSupplier}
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
                            Add Supplier
                        </button>
                        <button
                            onClick={handleCreatePO}
                            style={{
                                padding: '15px 30px',
                                background: 'linear-gradient(135deg, #3182CE, #63B3ED)',
                                color: 'white',
                                border: 'none',
                                borderRadius: '50px',
                                fontSize: '16px',
                                fontWeight: 'bold',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '10px',
                                boxShadow: '0 5px 15px rgba(49, 130, 206, 0.3)',
                                transition: 'all 0.3s'
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                            <Truck size={20} />
                            Create PO
                        </button>
                        <button
                            onClick={handleAutoGeneratePOs}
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
                            <Package size={20} />
                            Auto-Generate POs
                        </button>
                    </div>
                </div>


                {/* Tabs */}
                <div style={{ background: 'white', padding: '10px', borderRadius: '20px', boxShadow: '0 5px 20px rgba(0,0,0,0.1)', marginBottom: '30px', display: 'inline-flex', gap: '10px' }}>
                    <button
                        onClick={() => setActiveTab('suppliers')}
                        style={{
                            padding: '12px 30px',
                            background: activeTab === 'suppliers' ? 'linear-gradient(135deg, #E53E3E, #FF6B47)' : 'transparent',
                            color: activeTab === 'suppliers' ? 'white' : '#666',
                            border: 'none',
                            borderRadius: '15px',
                            fontSize: '16px',
                            fontWeight: 'bold',
                            cursor: 'pointer',
                            transition: 'all 0.3s'
                        }}>
                        Suppliers ({suppliers.length})
                    </button>
                    <button
                        onClick={() => setActiveTab('purchase-orders')}
                        style={{
                            padding: '12px 30px',
                            background: activeTab === 'purchase-orders' ? 'linear-gradient(135deg, #E53E3E, #FF6B47)' : 'transparent',
                            color: activeTab === 'purchase-orders' ? 'white' : '#666',
                            border: 'none',
                            borderRadius: '15px',
                            fontSize: '16px',
                            fontWeight: 'bold',
                            cursor: 'pointer',
                            transition: 'all 0.3s'
                        }}>
                        Purchase Orders ({purchaseOrders.length})
                    </button>
                </div>

                {/* Suppliers Tab */}
                {activeTab === 'suppliers' && (
                    <>
                        {/* Filters */}
                        <div style={{ background: 'white', padding: '25px', borderRadius: '20px', boxShadow: '0 5px 20px rgba(0,0,0,0.1)', marginBottom: '30px' }}>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
                                {/* Search */}
                                <div style={{ position: 'relative' }}>
                                    <Search size={20} color="#999" style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)' }} />
                                    <input
                                        type="text"
                                        placeholder="Search suppliers..."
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

                                {/* Refresh Button */}
                                <button
                                    onClick={() => {
                                        fetchSuppliers();
                                        fetchPurchaseOrders();
                                    }}
                                    style={{
                                        padding: '12px 30px',
                                        fontSize: '16px',
                                        border: '2px solid #E53E3E',
                                        borderRadius: '50px',
                                        outline: 'none',
                                        fontFamily: 'Fredoka, sans-serif',
                                        cursor: 'pointer',
                                        background: 'white',
                                        color: '#E53E3E',
                                        fontWeight: 'bold',
                                        transition: 'all 0.3s'
                                    }}
                                    onMouseEnter={(e) => {
                                        e.target.style.background = '#E53E3E';
                                        e.target.style.color = 'white';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.target.style.background = 'white';
                                        e.target.style.color = '#E53E3E';
                                    }}>
                                    Refresh Data
                                </button>

                                {/* Stats */}
                                <div style={{ display: 'flex', alignItems: 'center', gap: '20px', padding: '0 20px' }}>
                                    <div>
                                        <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#E53E3E' }}>
                                            {suppliers.length}
                                        </div>
                                        <div style={{ fontSize: '14px', color: '#666' }}>Total Suppliers</div>
                                    </div>
                                    <div style={{ width: '2px', height: '40px', background: '#FFE5E5' }} />
                                    <div>
                                        <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#38A169' }}>
                                            {purchaseOrders.length}
                                        </div>
                                        <div style={{ fontSize: '14px', color: '#666' }}>Purchase Orders</div>
                                    </div>
                                </div>
                            </div>
                        </div>


                        {/* Suppliers Grid */}
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '25px' }}>
                            {filteredSuppliers.map((supplier) => (
                                <div key={supplier.supplier_id} style={{
                                    background: 'white',
                                    padding: '30px',
                                    borderRadius: '20px',
                                    boxShadow: '0 5px 20px rgba(0,0,0,0.1)',
                                    transition: 'all 0.3s',
                                    position: 'relative'
                                }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.transform = 'translateY(-5px)';
                                        e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.15)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.transform = 'translateY(0)';
                                        e.currentTarget.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
                                    }}>
                                    {/* Supplier ID Badge */}
                                    <span style={{
                                        position: 'absolute',
                                        top: '20px',
                                        right: '20px',
                                        padding: '6px 12px',
                                        fontSize: '12px',
                                        fontWeight: 'bold',
                                        color: 'white',
                                        background: '#E53E3E',
                                        borderRadius: '20px'
                                    }}>
                                        ID: {supplier.supplier_id}
                                    </span>

                                    {/* Supplier Icon */}
                                    <div style={{
                                        width: '60px',
                                        height: '60px',
                                        background: 'linear-gradient(135deg, #E53E3E, #FF6B47)',
                                        borderRadius: '15px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        marginBottom: '20px'
                                    }}>
                                        <Building2 size={32} color="white" />
                                    </div>

                                    {/* Supplier Name */}
                                    <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: '#333', marginBottom: '15px' }}>
                                        {supplier.name}
                                    </h3>

                                    {/* Contact Info */}
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', color: '#666' }}>
                                            <Mail size={16} color="#E53E3E" />
                                            {supplier.contact_person}
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', color: '#666' }}>
                                            <Mail size={16} color="#E53E3E" />
                                            {supplier.email}
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', color: '#666' }}>
                                            <Phone size={16} color="#E53E3E" />
                                            {supplier.phone}
                                        </div>
                                    </div>

                                    {/* Stats */}
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '15px', marginBottom: '20px', padding: '15px', background: '#FFF9F0', borderRadius: '12px' }}>
                                        <div>
                                            <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#E53E3E' }}>
                                                {supplier.total_purchase_orders || 0}
                                            </div>
                                            <div style={{ fontSize: '12px', color: '#666' }}>Purchase Orders</div>
                                        </div>
                                    </div>

                                    {/* Actions */}
                                    <div style={{ display: 'flex', gap: '10px' }}>
                                        <button
                                            onClick={() => handleEditSupplier(supplier)}
                                            style={{
                                                flex: 1,
                                                padding: '10px',
                                                background: '#3182CE',
                                                color: 'white',
                                                border: 'none',
                                                borderRadius: '10px',
                                                fontSize: '14px',
                                                fontWeight: 'bold',
                                                cursor: 'pointer',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                gap: '5px',
                                                transition: 'all 0.3s'
                                            }}
                                            onMouseEnter={(e) => e.currentTarget.style.background = '#2C5282'}
                                            onMouseLeave={(e) => e.currentTarget.style.background = '#3182CE'}>
                                            <Edit2 size={16} />
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => handleDeleteSupplier(supplier.supplier_id)}
                                            style={{
                                                flex: 1,
                                                padding: '10px',
                                                background: '#E53E3E',
                                                color: 'white',
                                                border: 'none',
                                                borderRadius: '10px',
                                                fontSize: '14px',
                                                fontWeight: 'bold',
                                                cursor: 'pointer',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                gap: '5px',
                                                transition: 'all 0.3s'
                                            }}
                                            onMouseEnter={(e) => e.currentTarget.style.background = '#C53030'}
                                            onMouseLeave={(e) => e.currentTarget.style.background = '#E53E3E'}>
                                            <Trash2 size={16} />
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                )}


                {/* Purchase Orders Tab */}
                {activeTab === 'purchase-orders' && (
                    <div style={{ background: 'white', borderRadius: '20px', boxShadow: '0 5px 20px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
                        <div style={{ overflowX: 'auto' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                <thead>
                                    <tr style={{ background: 'linear-gradient(135deg, #E53E3E, #FF6B47)', color: 'white' }}>
                                        <th style={{ padding: '20px', textAlign: 'left', fontSize: '16px', fontWeight: 'bold' }}>PO ID</th>
                                        <th style={{ padding: '20px', textAlign: 'left', fontSize: '16px', fontWeight: 'bold' }}>Supplier</th>
                                        <th style={{ padding: '20px', textAlign: 'left', fontSize: '16px', fontWeight: 'bold' }}>Product</th>
                                        <th style={{ padding: '20px', textAlign: 'left', fontSize: '16px', fontWeight: 'bold' }}>Quantity</th>
                                        <th style={{ padding: '20px', textAlign: 'left', fontSize: '16px', fontWeight: 'bold' }}>Total Cost</th>
                                        <th style={{ padding: '20px', textAlign: 'left', fontSize: '16px', fontWeight: 'bold' }}>Status</th>
                                        <th style={{ padding: '20px', textAlign: 'left', fontSize: '16px', fontWeight: 'bold' }}>Expected Delivery</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {purchaseOrders.map((po, index) => (
                                        <tr key={po.po_id} style={{
                                            background: index % 2 === 0 ? '#FFF9F0' : 'white',
                                            transition: 'all 0.3s'
                                        }}
                                            onMouseEnter={(e) => e.currentTarget.style.background = '#FFE8CC'}
                                            onMouseLeave={(e) => e.currentTarget.style.background = index % 2 === 0 ? '#FFF9F0' : 'white'}>
                                            <td style={{ padding: '20px', fontSize: '16px', fontWeight: 'bold', color: '#E53E3E' }}>
                                                #{po.po_id}
                                            </td>
                                            <td style={{ padding: '20px', fontSize: '16px', color: '#333' }}>
                                                {po.supplier_name}
                                            </td>
                                            <td style={{ padding: '20px', fontSize: '16px', fontWeight: 'bold', color: '#333' }}>
                                                {po.toy_name}
                                            </td>
                                            <td style={{ padding: '20px', fontSize: '16px', color: '#666' }}>
                                                {po.quantity_ordered} units
                                            </td>
                                            <td style={{ padding: '20px', fontSize: '18px', fontWeight: 'bold', color: '#38A169' }}>
                                                ${po.total_cost.toFixed(2)}
                                            </td>
                                            <td style={{ padding: '20px' }}>
                                                <select
                                                    value={po.status}
                                                    onChange={(e) => handleUpdatePOStatus(po.po_id, e.target.value, po.toy_name, po.quantity_ordered)}
                                                    style={{
                                                        padding: '8px 12px',
                                                        fontSize: '14px',
                                                        fontWeight: 'bold',
                                                        color: 'white',
                                                        background: getStatusColor(po.status),
                                                        border: '2px solid rgba(255,255,255,0.3)',
                                                        borderRadius: '10px',
                                                        cursor: 'pointer',
                                                        textTransform: 'capitalize',
                                                        outline: 'none'
                                                    }}>
                                                    <option value="pending" style={{ background: '#FF9800', color: 'white' }}>Pending</option>
                                                    <option value="approved" style={{ background: '#2196F3', color: 'white' }}>Approved</option>
                                                    <option value="received" style={{ background: '#4CAF50', color: 'white' }}>Received</option>
                                                    <option value="cancelled" style={{ background: '#E53E3E', color: 'white' }}>Cancelled</option>
                                                </select>
                                            </td>
                                            <td style={{ padding: '20px', fontSize: '14px', color: '#666' }}>
                                                {new Date(po.expected_delivery_date).toLocaleDateString('en-US', {
                                                    month: 'short',
                                                    day: 'numeric',
                                                    year: 'numeric'
                                                })}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}


                {/* Add/Edit Supplier Modal */}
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
                                {modalMode === 'add' ? 'Add New Supplier' : 'Edit Supplier'}
                            </h2>

                            <form onSubmit={handleSubmit}>
                                {/* Supplier Name */}
                                <div style={{ marginBottom: '20px' }}>
                                    <label style={{ display: 'block', fontSize: '16px', fontWeight: '600', color: '#333', marginBottom: '8px' }}>
                                        Supplier Name *
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        required
                                        placeholder="e.g., ToyWorld Distributors"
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

                                {/* Contact Person */}
                                <div style={{ marginBottom: '20px' }}>
                                    <label style={{ display: 'block', fontSize: '16px', fontWeight: '600', color: '#333', marginBottom: '8px' }}>
                                        Contact Person *
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.contact_person}
                                        onChange={(e) => setFormData({ ...formData, contact_person: e.target.value })}
                                        required
                                        placeholder="e.g., John Smith"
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

                                {/* Email and Phone */}
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
                                    <div>
                                        <label style={{ display: 'block', fontSize: '16px', fontWeight: '600', color: '#333', marginBottom: '8px' }}>
                                            Email *
                                        </label>
                                        <input
                                            type="email"
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            required
                                            placeholder="email@example.com"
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
                                            Phone *
                                        </label>
                                        <input
                                            type="tel"
                                            value={formData.phone}
                                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                            required
                                            placeholder="+1 (555) 123-4567"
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

                                {/* Address */}
                                <div style={{ marginBottom: '30px' }}>
                                    <label style={{ display: 'block', fontSize: '16px', fontWeight: '600', color: '#333', marginBottom: '8px' }}>
                                        Address *
                                    </label>
                                    <textarea
                                        value={formData.address}
                                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                        required
                                        placeholder="Full address"
                                        rows="3"
                                        style={{
                                            width: '100%',
                                            padding: '12px 15px',
                                            fontSize: '16px',
                                            border: '2px solid #FFE5E5',
                                            borderRadius: '12px',
                                            outline: 'none',
                                            fontFamily: 'Fredoka, sans-serif',
                                            resize: 'vertical'
                                        }}
                                    />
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
                                        {modalMode === 'add' ? 'Add Supplier' : 'Update Supplier'}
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

            {/* Create Purchase Order Modal */}
            {showPOModal && (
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
                        position: 'relative'
                    }}>
                        {/* Close Button */}
                        <button
                            onClick={() => setShowPOModal(false)}
                            style={{
                                position: 'absolute',
                                top: '20px',
                                right: '20px',
                                background: 'none',
                                border: 'none',
                                cursor: 'pointer',
                                padding: '5px'
                            }}>
                            <X size={24} color="#666" />
                        </button>

                        {/* Modal Header */}
                        <h2 style={{ fontSize: '28px', fontWeight: 'bold', color: '#E53E3E', marginBottom: '10px' }}>
                            Create Purchase Order
                        </h2>
                        <p style={{ fontSize: '14px', color: '#666', marginBottom: '30px' }}>
                            Order toys from suppliers to restock inventory
                        </p>

                        {/* PO Form */}
                        <form onSubmit={handlePOSubmit}>
                            {/* Supplier Selection */}
                            <div style={{ marginBottom: '20px' }}>
                                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#333', marginBottom: '8px' }}>
                                    Supplier *
                                </label>
                                <select
                                    value={poFormData.supplier_id}
                                    onChange={(e) => {
                                        setPOFormData({
                                            ...poFormData,
                                            supplier_id: e.target.value,
                                            toy_id: '' // Reset product selection when supplier changes
                                        });
                                    }}
                                    required
                                    style={{
                                        width: '100%',
                                        padding: '12px',
                                        fontSize: '16px',
                                        border: '2px solid #E2E8F0',
                                        borderRadius: '10px',
                                        outline: 'none',
                                        fontFamily: 'Fredoka, sans-serif'
                                    }}>
                                    <option value="">Select Supplier</option>
                                    {suppliers.map(supplier => (
                                        <option key={supplier.supplier_id} value={supplier.supplier_id}>
                                            {supplier.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Toy Selection */}
                            <div style={{ marginBottom: '20px' }}>
                                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#333', marginBottom: '8px' }}>
                                    Product *
                                </label>
                                <select
                                    value={poFormData.toy_id}
                                    onChange={(e) => {
                                        const selectedToyId = e.target.value;
                                        const selectedToy = toys.find(t => t.toy_id === parseInt(selectedToyId));

                                        // Auto-fill supplier if product has a preferred supplier and no supplier is selected yet
                                        if (selectedToy && selectedToy.preferred_supplier_id && !poFormData.supplier_id) {
                                            setPOFormData({
                                                ...poFormData,
                                                toy_id: selectedToyId,
                                                supplier_id: selectedToy.preferred_supplier_id.toString(),
                                                unit_cost: (selectedToy.price * 0.6).toFixed(2) // Estimate: 60% of retail price
                                            });
                                        } else {
                                            setPOFormData({
                                                ...poFormData,
                                                toy_id: selectedToyId,
                                                unit_cost: selectedToy ? (selectedToy.price * 0.6).toFixed(2) : ''
                                            });
                                        }
                                    }}
                                    required
                                    style={{
                                        width: '100%',
                                        padding: '12px',
                                        fontSize: '16px',
                                        border: '2px solid #E2E8F0',
                                        borderRadius: '10px',
                                        outline: 'none',
                                        fontFamily: 'Fredoka, sans-serif'
                                    }}>
                                    <option value="">Select Product</option>
                                    {Array.isArray(toys) && toys
                                        .filter(toy => {
                                            // If no supplier selected, show all toys
                                            if (!poFormData.supplier_id) return true;
                                            // If supplier selected, show only toys with that preferred supplier
                                            return toy.preferred_supplier_id === parseInt(poFormData.supplier_id);
                                        })
                                        .map(toy => (
                                            <option key={toy.toy_id} value={toy.toy_id}>
                                                {toy.name} (Stock: {toy.stock})
                                            </option>
                                        ))
                                    }
                                    {/* Show message if no products for selected supplier */}
                                    {poFormData.supplier_id && Array.isArray(toys) &&
                                        toys.filter(toy => toy.preferred_supplier_id === parseInt(poFormData.supplier_id)).length === 0 && (
                                            <option value="" disabled>No products assigned to this supplier</option>
                                        )}
                                </select>
                                {poFormData.supplier_id && Array.isArray(toys) && (
                                    <p style={{ fontSize: '12px', color: '#666', marginTop: '8px' }}>
                                        {toys.filter(toy => toy.preferred_supplier_id === parseInt(poFormData.supplier_id)).length > 0
                                            ? `Showing products with this supplier as preferred supplier`
                                            : `⚠️ No products assigned to this supplier. Assign products in Inventory page.`
                                        }
                                    </p>
                                )}
                            </div>

                            {/* Quantity */}
                            <div style={{ marginBottom: '20px' }}>
                                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#333', marginBottom: '8px' }}>
                                    Quantity to Order *
                                </label>
                                <input
                                    type="number"
                                    value={poFormData.quantity_ordered}
                                    onChange={(e) => setPOFormData({ ...poFormData, quantity_ordered: e.target.value })}
                                    required
                                    min="1"
                                    placeholder="Enter quantity"
                                    style={{
                                        width: '100%',
                                        padding: '12px',
                                        fontSize: '16px',
                                        border: '2px solid #E2E8F0',
                                        borderRadius: '10px',
                                        outline: 'none',
                                        fontFamily: 'Fredoka, sans-serif'
                                    }}
                                />
                            </div>

                            {/* Unit Cost */}
                            <div style={{ marginBottom: '20px' }}>
                                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#333', marginBottom: '8px' }}>
                                    Unit Cost ($) *
                                </label>
                                <input
                                    type="number"
                                    step="0.01"
                                    value={poFormData.unit_cost}
                                    onChange={(e) => setPOFormData({ ...poFormData, unit_cost: e.target.value })}
                                    required
                                    min="0.01"
                                    placeholder="Enter cost per unit"
                                    style={{
                                        width: '100%',
                                        padding: '12px',
                                        fontSize: '16px',
                                        border: '2px solid #E2E8F0',
                                        borderRadius: '10px',
                                        outline: 'none',
                                        fontFamily: 'Fredoka, sans-serif'
                                    }}
                                />
                            </div>

                            {/* Total Cost Display */}
                            {poFormData.quantity_ordered && poFormData.unit_cost && (
                                <div style={{
                                    padding: '15px',
                                    background: '#FFF9F0',
                                    borderRadius: '10px',
                                    marginBottom: '20px'
                                }}>
                                    <div style={{ fontSize: '14px', color: '#666', marginBottom: '5px' }}>Total Cost:</div>
                                    <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#E53E3E' }}>
                                        ${(parseFloat(poFormData.quantity_ordered) * parseFloat(poFormData.unit_cost)).toFixed(2)}
                                    </div>
                                </div>
                            )}

                            {/* Expected Delivery Date */}
                            <div style={{ marginBottom: '20px' }}>
                                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#333', marginBottom: '8px' }}>
                                    Expected Delivery Date
                                </label>
                                <input
                                    type="date"
                                    value={poFormData.expected_delivery_date}
                                    onChange={(e) => setPOFormData({ ...poFormData, expected_delivery_date: e.target.value })}
                                    style={{
                                        width: '100%',
                                        padding: '12px',
                                        fontSize: '16px',
                                        border: '2px solid #E2E8F0',
                                        borderRadius: '10px',
                                        outline: 'none',
                                        fontFamily: 'Fredoka, sans-serif'
                                    }}
                                />
                            </div>

                            {/* Notes */}
                            <div style={{ marginBottom: '30px' }}>
                                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#333', marginBottom: '8px' }}>
                                    Notes
                                </label>
                                <textarea
                                    value={poFormData.notes}
                                    onChange={(e) => setPOFormData({ ...poFormData, notes: e.target.value })}
                                    placeholder="Add any notes or special instructions"
                                    rows="3"
                                    style={{
                                        width: '100%',
                                        padding: '12px',
                                        fontSize: '16px',
                                        border: '2px solid #E2E8F0',
                                        borderRadius: '10px',
                                        outline: 'none',
                                        fontFamily: 'Fredoka, sans-serif',
                                        resize: 'vertical'
                                    }}
                                />
                            </div>

                            {/* Buttons */}
                            <div style={{ display: 'flex', gap: '10px' }}>
                                <button
                                    type="submit"
                                    disabled={loading}
                                    style={{
                                        flex: 1,
                                        padding: '15px',
                                        background: loading ? '#ccc' : 'linear-gradient(135deg, #E53E3E, #FF6B47)',
                                        color: 'white',
                                        border: 'none',
                                        borderRadius: '50px',
                                        fontSize: '16px',
                                        fontWeight: 'bold',
                                        cursor: loading ? 'not-allowed' : 'pointer'
                                    }}>
                                    {loading ? 'Creating...' : 'Create Purchase Order'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setShowPOModal(false)}
                                    style={{
                                        flex: 1,
                                        padding: '15px',
                                        background: 'white',
                                        color: '#666',
                                        border: '2px solid #E2E8F0',
                                        borderRadius: '50px',
                                        fontSize: '16px',
                                        fontWeight: 'bold',
                                        cursor: 'pointer'
                                    }}>
                                    Cancel
                                </button>
                            </div>
                        </form>

                        {/* Auto-Generate Option */}
                        <div style={{
                            marginTop: '30px',
                            padding: '20px',
                            background: '#E6F7EE',
                            borderRadius: '15px',
                            border: '2px solid #48BB78'
                        }}>
                            <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#2D3748', marginBottom: '10px' }}>
                                💡 Quick Option: Auto-Generate POs
                            </div>
                            <div style={{ fontSize: '14px', color: '#4A5568', marginBottom: '15px' }}>
                                Automatically create purchase orders for all toys with stock below 10 units
                            </div>
                            <button
                                onClick={handleAutoGeneratePOs}
                                disabled={loading}
                                style={{
                                    padding: '12px 24px',
                                    background: loading ? '#ccc' : '#48BB78',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '50px',
                                    fontSize: '14px',
                                    fontWeight: 'bold',
                                    cursor: loading ? 'not-allowed' : 'pointer'
                                }}>
                                {loading ? 'Generating...' : 'Auto-Generate POs'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Suppliers;
