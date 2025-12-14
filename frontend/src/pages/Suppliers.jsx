import { Building2, Edit2, Lock, Mail, Phone, Plus, Search, Trash2, Truck, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Suppliers = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { user, isAuthenticated, authLoading } = useAuth();

    // Mock suppliers data
    const [suppliers, setSuppliers] = useState([
        {
            supplier_id: 1,
            name: 'ToyWorld Distributors',
            contact_person: 'John Smith',
            email: 'john@toyworld.com',
            phone: '+1 (555) 123-4567',
            address: '123 Toy Street, New York, NY 10001',
            created_at: '2024-01-15',
            total_orders: 45,
            total_spent: 125430.50,
            status: 'active'
        },
        {
            supplier_id: 2,
            name: 'Global Toys Inc',
            contact_person: 'Sarah Johnson',
            email: 'sarah@globaltoys.com',
            phone: '+1 (555) 234-5678',
            address: '456 Play Avenue, Los Angeles, CA 90001',
            created_at: '2024-02-20',
            total_orders: 32,
            total_spent: 89250.75,
            status: 'active'
        },
        {
            supplier_id: 3,
            name: 'Kids Fun Supplies',
            contact_person: 'Mike Wilson',
            email: 'mike@kidsfun.com',
            phone: '+1 (555) 345-6789',
            address: '789 Game Road, Chicago, IL 60601',
            created_at: '2024-03-10',
            total_orders: 28,
            total_spent: 67890.25,
            status: 'active'
        },
        {
            supplier_id: 4,
            name: 'Premium Toy Warehouse',
            contact_person: 'Emily Brown',
            email: 'emily@premiumtoys.com',
            phone: '+1 (555) 456-7890',
            address: '321 Fun Lane, Houston, TX 77001',
            created_at: '2024-04-05',
            total_orders: 15,
            total_spent: 45670.00,
            status: 'inactive'
        }
    ]);

    // Mock purchase orders data
    const [purchaseOrders, setPurchaseOrders] = useState([
        {
            po_id: 1,
            supplier_id: 1,
            supplier_name: 'ToyWorld Distributors',
            toy_name: 'LEGO Star Wars Set',
            quantity_ordered: 50,
            unit_cost: 45.00,
            total_cost: 2250.00,
            status: 'delivered',
            order_date: '2025-12-01',
            expected_delivery_date: '2025-12-10',
            notes: 'Urgent restock'
        },
        {
            po_id: 2,
            supplier_id: 2,
            supplier_name: 'Global Toys Inc',
            toy_name: 'Barbie Dreamhouse',
            quantity_ordered: 30,
            unit_cost: 120.00,
            total_cost: 3600.00,
            status: 'pending',
            order_date: '2025-12-10',
            expected_delivery_date: '2025-12-20',
            notes: 'Low stock alert'
        },
        {
            po_id: 3,
            supplier_id: 1,
            supplier_name: 'ToyWorld Distributors',
            toy_name: 'Hot Wheels Track Set',
            quantity_ordered: 40,
            unit_cost: 25.00,
            total_cost: 1000.00,
            status: 'shipped',
            order_date: '2025-12-08',
            expected_delivery_date: '2025-12-15',
            notes: 'Regular reorder'
        }
    ]);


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

    // Auth check
    useEffect(() => {
        if (!authLoading) {
            if (!isAuthenticated) {
                navigate('/login', { state: { from: location.pathname } });
            }
        }
    }, [isAuthenticated, authLoading, navigate, location]);

    // Filter suppliers
    const filteredSuppliers = suppliers.filter(supplier => {
        const matchesSearch =
            supplier.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            supplier.contact_person.toLowerCase().includes(searchTerm.toLowerCase()) ||
            supplier.email.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = filterStatus === 'all' || supplier.status === filterStatus;
        return matchesSearch && matchesStatus;
    });

    // Get status color
    const getStatusColor = (status) => {
        switch (status) {
            case 'delivered': return '#4CAF50';
            case 'shipped': return '#2196F3';
            case 'pending': return '#FF9800';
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
    const handleDeleteSupplier = (supplierId) => {
        if (window.confirm('Are you sure you want to delete this supplier?')) {
            setSuppliers(suppliers.filter(s => s.supplier_id !== supplierId));
            alert('Supplier deleted successfully!');
        }
    };

    // Handle submit
    const handleSubmit = (e) => {
        e.preventDefault();

        if (modalMode === 'add') {
            const newSupplier = {
                supplier_id: suppliers.length + 1,
                ...formData,
                created_at: new Date().toISOString().split('T')[0],
                total_orders: 0,
                total_spent: 0,
                status: 'active'
            };
            setSuppliers([...suppliers, newSupplier]);
            alert('Supplier added successfully!');
        } else {
            setSuppliers(suppliers.map(s => s.supplier_id === selectedSupplier.supplier_id ? {
                ...s,
                ...formData
            } : s));
            alert('Supplier updated successfully!');
        }

        setShowModal(false);
    };

    // Handle create purchase order
    const handleCreatePO = () => {
        alert('Purchase Order creation form would open here');
        setShowPOModal(true);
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

                                {/* Status Filter */}
                                <select
                                    value={filterStatus}
                                    onChange={(e) => setFilterStatus(e.target.value)}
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
                                    <option value="all">All Status</option>
                                    <option value="active">Active</option>
                                    <option value="inactive">Inactive</option>
                                </select>

                                {/* Stats */}
                                <div style={{ display: 'flex', alignItems: 'center', gap: '20px', padding: '0 20px' }}>
                                    <div>
                                        <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#E53E3E' }}>
                                            {suppliers.filter(s => s.status === 'active').length}
                                        </div>
                                        <div style={{ fontSize: '14px', color: '#666' }}>Active</div>
                                    </div>
                                    <div style={{ width: '2px', height: '40px', background: '#FFE5E5' }} />
                                    <div>
                                        <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#38A169' }}>
                                            ${suppliers.reduce((sum, s) => sum + s.total_spent, 0).toLocaleString()}
                                        </div>
                                        <div style={{ fontSize: '14px', color: '#666' }}>Total Spent</div>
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
                                    {/* Status Badge */}
                                    <span style={{
                                        position: 'absolute',
                                        top: '20px',
                                        right: '20px',
                                        padding: '6px 12px',
                                        fontSize: '12px',
                                        fontWeight: 'bold',
                                        color: 'white',
                                        background: getStatusColor(supplier.status),
                                        borderRadius: '20px',
                                        textTransform: 'capitalize'
                                    }}>
                                        {supplier.status}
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
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '20px', padding: '15px', background: '#FFF9F0', borderRadius: '12px' }}>
                                        <div>
                                            <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#E53E3E' }}>
                                                {supplier.total_orders}
                                            </div>
                                            <div style={{ fontSize: '12px', color: '#666' }}>Total Orders</div>
                                        </div>
                                        <div>
                                            <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#38A169' }}>
                                                ${supplier.total_spent.toLocaleString()}
                                            </div>
                                            <div style={{ fontSize: '12px', color: '#666' }}>Total Spent</div>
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
                                                <span style={{
                                                    padding: '6px 14px',
                                                    fontSize: '12px',
                                                    fontWeight: 'bold',
                                                    color: 'white',
                                                    background: getStatusColor(po.status),
                                                    borderRadius: '20px',
                                                    textTransform: 'capitalize'
                                                }}>
                                                    {po.status}
                                                </span>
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
        </div>
    );
};

export default Suppliers;
