import { ChevronRight, Heart, Minus, Plus, Share2, ShoppingCart, Star, Truck } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [selectedImage, setSelectedImage] = useState(0);
    const [quantity, setQuantity] = useState(1);
    const [activeTab, setActiveTab] = useState('description');
    const [isWishlisted, setIsWishlisted] = useState(false);

    useEffect(() => {
        fetchProduct();
    }, [id]);

    const fetchProduct = async () => {
        try {
            // Mock product data for design
            const mockProduct = {
                toy_id: id,
                name: 'Teddy Bear Plush Toy',
                price: 29.99,
                original_price: 39.99,
                stock: 15,
                category_id: 1,
                category_name: 'Baby Care',
                images: [
                    'https://images.unsplash.com/photo-1551361415-69c87624334f?w=600&h=600&fit=crop',
                    'https://images.unsplash.com/photo-1530325553241-4f6e7690cf36?w=600&h=600&fit=crop',
                    'https://images.unsplash.com/photo-1563291074-2bf8677ac0e5?w=600&h=600&fit=crop',
                    'https://images.unsplash.com/photo-1519689373023-dd07c7988603?w=600&h=600&fit=crop'
                ],
                rating: 4.8,
                reviews: 124,
                description: 'This adorable teddy bear is the perfect companion for your little one. Made with ultra-soft, hypoallergenic materials, it\'s safe for babies and toddlers. The plush toy features embroidered eyes for safety and comes in a beautiful brown color that kids love.',
                features: [
                    'Ultra-soft hypoallergenic material',
                    'Safe embroidered eyes',
                    'Machine washable',
                    'Perfect size for hugging (12 inches)',
                    'Suitable for ages 0+',
                    'CE certified and safety tested'
                ],
                specifications: {
                    'Age Range': '0-5 years',
                    'Material': 'Polyester plush',
                    'Dimensions': '12 x 8 x 6 inches',
                    'Weight': '8 oz',
                    'Color': 'Brown',
                    'Care Instructions': 'Machine washable',
                    'Safety': 'CE certified, ASTM compliant'
                },
                reviews_list: [
                    {
                        id: 1,
                        user: 'Sarah M.',
                        rating: 5,
                        date: '2 days ago',
                        comment: 'My daughter absolutely loves this teddy bear! It\'s so soft and cuddly. Great quality!',
                        helpful: 45
                    },
                    {
                        id: 2,
                        user: 'John D.',
                        rating: 5,
                        date: '1 week ago',
                        comment: 'Perfect gift for my nephew. The quality is excellent and it arrived quickly.',
                        helpful: 32
                    },
                    {
                        id: 3,
                        user: 'Emily R.',
                        rating: 4,
                        date: '2 weeks ago',
                        comment: 'Very cute and soft. My son sleeps with it every night. Only wish it came in more colors.',
                        helpful: 28
                    }
                ]
            };

            setProduct(mockProduct);

            // Uncomment to use real API
            // const response = await inventoryAPI.getById(id);
            // setProduct(response.data.data);
        } catch (error) {
            console.error('Error fetching product:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleQuantityChange = (change) => {
        const newQuantity = quantity + change;
        if (newQuantity >= 1 && newQuantity <= product.stock) {
            setQuantity(newQuantity);
        }
    };

    const handleAddToCart = async () => {
        const success = await addToCart(product, quantity);
        if (success) {
            alert(`Added ${quantity} ${product.name} to cart!`);
            navigate('/cart');
        }
    };

    const handleBuyNow = () => {
        console.log('Buy now:', { product, quantity });
        // Buy now logic
        navigate('/checkout');
    };

    const getStockStatus = () => {
        if (product.stock === 0) return { text: 'Out of Stock', color: '#E53E3E', bg: '#FEE' };
        if (product.stock < 10) return { text: `Only ${product.stock} left!`, color: '#DD6B20', bg: '#FFF5E5' };
        return { text: 'In Stock', color: '#48BB78', bg: '#E6F7EE' };
    };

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
                    <p style={{ fontSize: '18px', color: '#4A5568' }}>Loading product...</p>
                    <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
                </div>
            </div>
        );
    }

    if (!product) {
        return (
            <div style={{ fontFamily: 'Fredoka, sans-serif', minHeight: '100vh', background: '#FFF9F0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '80px', marginBottom: '20px' }}>😕</div>
                    <h2 style={{ fontSize: '32px', fontWeight: 'bold', color: '#2D3748', marginBottom: '16px' }}>Product Not Found</h2>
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
                        Back to Products
                    </button>
                </div>
            </div>
        );
    }

    const stockStatus = getStockStatus();

    return (
        <div style={{ fontFamily: 'Fredoka, sans-serif', minHeight: '100vh', background: '#FFF9F0' }}>
            {/* Breadcrumb */}
            <div style={{ background: 'white', borderBottom: '2px solid #FFE5E5', padding: '16px 0' }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: '#4A5568' }}>
                        <span onClick={() => navigate('/')} style={{ cursor: 'pointer', color: '#E53E3E' }}>Home</span>
                        <ChevronRight size={16} />
                        <span onClick={() => navigate('/products')} style={{ cursor: 'pointer', color: '#E53E3E' }}>Products</span>
                        <ChevronRight size={16} />
                        <span>{product.category_name}</span>
                        <ChevronRight size={16} />
                        <span style={{ fontWeight: '600' }}>{product.name}</span>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 20px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', marginBottom: '60px' }}>
                    {/* Left: Image Gallery */}
                    <div>
                        {/* Main Image */}
                        <div style={{
                            background: 'white',
                            borderRadius: '25px',
                            padding: '20px',
                            marginBottom: '20px',
                            border: '4px solid #FFF9F0',
                            boxShadow: '0 8px 0px rgba(0,0,0,0.08)'
                        }}>
                            <img
                                src={product.images[selectedImage]}
                                alt={product.name}
                                style={{
                                    width: '100%',
                                    height: '500px',
                                    objectFit: 'cover',
                                    borderRadius: '20px'
                                }}
                            />
                        </div>

                        {/* Thumbnail Images */}
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px' }}>
                            {product.images.map((image, index) => (
                                <div
                                    key={index}
                                    onClick={() => setSelectedImage(index)}
                                    style={{
                                        background: 'white',
                                        borderRadius: '15px',
                                        padding: '8px',
                                        cursor: 'pointer',
                                        border: selectedImage === index ? '3px solid #E53E3E' : '3px solid #FFF9F0',
                                        transition: 'all 0.3s ease',
                                        boxShadow: selectedImage === index ? '0 4px 12px rgba(229,62,62,0.3)' : '0 2px 8px rgba(0,0,0,0.08)'
                                    }}
                                >
                                    <img
                                        src={image}
                                        alt={`${product.name} ${index + 1}`}
                                        style={{
                                            width: '100%',
                                            height: '100px',
                                            objectFit: 'cover',
                                            borderRadius: '10px'
                                        }}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right: Product Details */}
                    <div>
                        {/* Product Name */}
                        <h1 style={{ fontSize: '36px', fontWeight: 'bold', color: '#2D3748', marginBottom: '16px' }}>
                            {product.name}
                        </h1>

                        {/* Rating */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} size={20} fill={i < Math.floor(product.rating) ? '#FFD93D' : 'none'} color="#FFD93D" />
                                ))}
                            </div>
                            <span style={{ fontSize: '18px', fontWeight: '600', color: '#2D3748' }}>
                                {product.rating}
                            </span>
                            <span style={{ fontSize: '16px', color: '#718096' }}>
                                ({product.reviews} reviews)
                            </span>
                        </div>

                        {/* Price */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
                            <span style={{ fontSize: '42px', fontWeight: 'bold', color: '#E53E3E' }}>
                                ${product.price}
                            </span>
                            {product.original_price && (
                                <>
                                    <span style={{ fontSize: '24px', color: '#A0AEC0', textDecoration: 'line-through' }}>
                                        ${product.original_price}
                                    </span>
                                    <span style={{
                                        background: '#48BB78',
                                        color: 'white',
                                        padding: '6px 16px',
                                        borderRadius: '50px',
                                        fontSize: '14px',
                                        fontWeight: 'bold'
                                    }}>
                                        Save {Math.round(((product.original_price - product.price) / product.original_price) * 100)}%
                                    </span>
                                </>
                            )}
                        </div>

                        {/* Stock Status */}
                        <div style={{
                            background: stockStatus.bg,
                            color: stockStatus.color,
                            padding: '12px 20px',
                            borderRadius: '15px',
                            fontSize: '16px',
                            fontWeight: '600',
                            marginBottom: '24px',
                            display: 'inline-block'
                        }}>
                            {stockStatus.text}
                        </div>

                        {/* Short Description */}
                        <p style={{ fontSize: '16px', color: '#4A5568', lineHeight: '1.7', marginBottom: '32px' }}>
                            {product.description}
                        </p>

                        {/* Quantity Selector */}
                        <div style={{ marginBottom: '24px' }}>
                            <label style={{ fontSize: '16px', fontWeight: '600', color: '#2D3748', marginBottom: '12px', display: 'block' }}>
                                Quantity
                            </label>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <button
                                    onClick={() => handleQuantityChange(-1)}
                                    disabled={quantity <= 1}
                                    style={{
                                        width: '48px',
                                        height: '48px',
                                        borderRadius: '50%',
                                        border: '2px solid #E2E8F0',
                                        background: 'white',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        cursor: quantity <= 1 ? 'not-allowed' : 'pointer',
                                        transition: 'all 0.3s ease'
                                    }}
                                >
                                    <Minus size={20} color={quantity <= 1 ? '#CBD5E0' : '#E53E3E'} />
                                </button>
                                <input
                                    type="number"
                                    value={quantity}
                                    readOnly
                                    style={{
                                        width: '80px',
                                        height: '48px',
                                        textAlign: 'center',
                                        fontSize: '20px',
                                        fontWeight: 'bold',
                                        border: '2px solid #E2E8F0',
                                        borderRadius: '15px',
                                        fontFamily: 'Fredoka, sans-serif'
                                    }}
                                />
                                <button
                                    onClick={() => handleQuantityChange(1)}
                                    disabled={quantity >= product.stock}
                                    style={{
                                        width: '48px',
                                        height: '48px',
                                        borderRadius: '50%',
                                        border: '2px solid #E2E8F0',
                                        background: 'white',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        cursor: quantity >= product.stock ? 'not-allowed' : 'pointer',
                                        transition: 'all 0.3s ease'
                                    }}
                                >
                                    <Plus size={20} color={quantity >= product.stock ? '#CBD5E0' : '#E53E3E'} />
                                </button>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div style={{ display: 'flex', gap: '12px', marginBottom: '32px' }}>
                            <button
                                onClick={handleAddToCart}
                                disabled={product.stock === 0}
                                style={{
                                    flex: 1,
                                    background: product.stock === 0 ? '#E2E8F0' : 'linear-gradient(135deg, #E53E3E, #FF6B47)',
                                    color: 'white',
                                    border: 'none',
                                    padding: '18px 32px',
                                    borderRadius: '50px',
                                    fontSize: '18px',
                                    fontWeight: 'bold',
                                    cursor: product.stock === 0 ? 'not-allowed' : 'pointer',
                                    transition: 'all 0.3s ease',
                                    boxShadow: product.stock === 0 ? 'none' : '0 6px 0px #C53030',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '12px'
                                }}
                            >
                                <ShoppingCart size={22} />
                                Add to Cart
                            </button>

                            <button
                                onClick={() => setIsWishlisted(!isWishlisted)}
                                style={{
                                    width: '60px',
                                    height: '60px',
                                    borderRadius: '50%',
                                    background: isWishlisted ? '#FFE5E5' : 'white',
                                    border: '3px solid #E53E3E',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    cursor: 'pointer',
                                    transition: 'all 0.3s ease'
                                }}
                            >
                                <Heart size={24} fill={isWishlisted ? '#E53E3E' : 'none'} color="#E53E3E" />
                            </button>

                            <button
                                style={{
                                    width: '60px',
                                    height: '60px',
                                    borderRadius: '50%',
                                    background: 'white',
                                    border: '3px solid #E2E8F0',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    cursor: 'pointer',
                                    transition: 'all 0.3s ease'
                                }}
                            >
                                <Share2 size={22} color="#4A5568" />
                            </button>
                        </div>

                        <button
                            onClick={handleBuyNow}
                            disabled={product.stock === 0}
                            style={{
                                width: '100%',
                                background: 'white',
                                color: '#E53E3E',
                                border: '3px solid #E53E3E',
                                padding: '18px 32px',
                                borderRadius: '50px',
                                fontSize: '18px',
                                fontWeight: 'bold',
                                cursor: product.stock === 0 ? 'not-allowed' : 'pointer',
                                transition: 'all 0.3s ease',
                                marginBottom: '32px'
                            }}
                        >
                            Buy Now
                        </button>

                        {/* Trust Badges */}
                        <div style={{
                            background: 'white',
                            borderRadius: '20px',
                            padding: '24px',
                            border: '3px solid #FFF9F0',
                            display: 'grid',
                            gridTemplateColumns: 'repeat(2, 1fr)',
                            gap: '16px'
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <div style={{
                                    width: '48px',
                                    height: '48px',
                                    borderRadius: '50%',
                                    background: 'linear-gradient(135deg, #48BB78, #68D391)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}>
                                    <Truck size={24} color="white" />
                                </div>
                                <div>
                                    <div style={{ fontSize: '14px', fontWeight: 'bold', color: '#2D3748' }}>Free Shipping</div>
                                    <div style={{ fontSize: '12px', color: '#718096' }}>On orders over $50</div>
                                </div>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <div style={{
                                    width: '48px',
                                    height: '48px',
                                    borderRadius: '50%',
                                    background: 'linear-gradient(135deg, #3182CE, #63B3ED)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: '24px'
                                }}>
                                    🔒
                                </div>
                                <div>
                                    <div style={{ fontSize: '14px', fontWeight: 'bold', color: '#2D3748' }}>Secure Payment</div>
                                    <div style={{ fontSize: '12px', color: '#718096' }}>100% protected</div>
                                </div>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <div style={{
                                    width: '48px',
                                    height: '48px',
                                    borderRadius: '50%',
                                    background: 'linear-gradient(135deg, #DD6B20, #F6AD55)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: '24px'
                                }}>
                                    ↩️
                                </div>
                                <div>
                                    <div style={{ fontSize: '14px', fontWeight: 'bold', color: '#2D3748' }}>Easy Returns</div>
                                    <div style={{ fontSize: '12px', color: '#718096' }}>30-day guarantee</div>
                                </div>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <div style={{
                                    width: '48px',
                                    height: '48px',
                                    borderRadius: '50%',
                                    background: 'linear-gradient(135deg, #805AD5, #B794F6)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: '24px'
                                }}>
                                    💬
                                </div>
                                <div>
                                    <div style={{ fontSize: '14px', fontWeight: 'bold', color: '#2D3748' }}>24/7 Support</div>
                                    <div style={{ fontSize: '12px', color: '#718096' }}>Always here to help</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Tabs Section */}
                <div style={{
                    background: 'white',
                    borderRadius: '25px',
                    padding: '40px',
                    border: '4px solid #FFF9F0',
                    boxShadow: '0 8px 0px rgba(0,0,0,0.08)',
                    marginBottom: '60px'
                }}>
                    {/* Tab Navigation */}
                    <div style={{ display: 'flex', gap: '32px', borderBottom: '3px solid #FFE5E5', marginBottom: '32px' }}>
                        {['description', 'specifications', 'reviews'].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                style={{
                                    background: 'none',
                                    border: 'none',
                                    padding: '16px 0',
                                    fontSize: '18px',
                                    fontWeight: 'bold',
                                    color: activeTab === tab ? '#E53E3E' : '#718096',
                                    cursor: 'pointer',
                                    borderBottom: activeTab === tab ? '4px solid #E53E3E' : 'none',
                                    marginBottom: '-3px',
                                    textTransform: 'capitalize',
                                    transition: 'all 0.3s ease'
                                }}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>

                    {/* Tab Content */}
                    {activeTab === 'description' && (
                        <div>
                            <h3 style={{ fontSize: '24px', fontWeight: 'bold', color: '#2D3748', marginBottom: '20px' }}>
                                Product Description
                            </h3>
                            <p style={{ fontSize: '16px', color: '#4A5568', lineHeight: '1.8', marginBottom: '24px' }}>
                                {product.description}
                            </p>
                            <h4 style={{ fontSize: '20px', fontWeight: 'bold', color: '#2D3748', marginBottom: '16px' }}>
                                Key Features:
                            </h4>
                            <ul style={{ listStyle: 'none', padding: 0 }}>
                                {product.features.map((feature, index) => (
                                    <li key={index} style={{
                                        fontSize: '16px',
                                        color: '#4A5568',
                                        marginBottom: '12px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '12px'
                                    }}>
                                        <div style={{
                                            width: '24px',
                                            height: '24px',
                                            borderRadius: '50%',
                                            background: 'linear-gradient(135deg, #48BB78, #68D391)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            flexShrink: 0
                                        }}>
                                            <span style={{ color: 'white', fontSize: '14px', fontWeight: 'bold' }}>✓</span>
                                        </div>
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {activeTab === 'specifications' && (
                        <div>
                            <h3 style={{ fontSize: '24px', fontWeight: 'bold', color: '#2D3748', marginBottom: '20px' }}>
                                Product Specifications
                            </h3>
                            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                <tbody>
                                    {Object.entries(product.specifications).map(([key, value], index) => (
                                        <tr key={key} style={{ background: index % 2 === 0 ? '#FFF9F0' : 'white' }}>
                                            <td style={{
                                                padding: '16px 20px',
                                                fontSize: '16px',
                                                fontWeight: '600',
                                                color: '#2D3748',
                                                width: '40%'
                                            }}>
                                                {key}
                                            </td>
                                            <td style={{
                                                padding: '16px 20px',
                                                fontSize: '16px',
                                                color: '#4A5568'
                                            }}>
                                                {value}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {activeTab === 'reviews' && (
                        <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
                                <div>
                                    <h3 style={{ fontSize: '24px', fontWeight: 'bold', color: '#2D3748', marginBottom: '8px' }}>
                                        Customer Reviews
                                    </h3>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                            {[...Array(5)].map((_, i) => (
                                                <Star key={i} size={24} fill={i < Math.floor(product.rating) ? '#FFD93D' : 'none'} color="#FFD93D" />
                                            ))}
                                        </div>
                                        <span style={{ fontSize: '20px', fontWeight: 'bold', color: '#2D3748' }}>
                                            {product.rating} out of 5
                                        </span>
                                        <span style={{ fontSize: '16px', color: '#718096' }}>
                                            ({product.reviews} reviews)
                                        </span>
                                    </div>
                                </div>
                                <button style={{
                                    background: 'linear-gradient(135deg, #E53E3E, #FF6B47)',
                                    color: 'white',
                                    border: 'none',
                                    padding: '14px 28px',
                                    borderRadius: '50px',
                                    fontSize: '16px',
                                    fontWeight: 'bold',
                                    cursor: 'pointer',
                                    boxShadow: '0 4px 0px #C53030'
                                }}>
                                    Write a Review
                                </button>
                            </div>

                            {/* Reviews List */}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                                {product.reviews_list.map((review) => (
                                    <div key={review.id} style={{
                                        background: '#FFF9F0',
                                        borderRadius: '20px',
                                        padding: '24px',
                                        border: '2px solid #FFE5E5'
                                    }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '12px' }}>
                                            <div>
                                                <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#2D3748', marginBottom: '8px' }}>
                                                    {review.user}
                                                </div>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                                    {[...Array(5)].map((_, i) => (
                                                        <Star key={i} size={16} fill={i < review.rating ? '#FFD93D' : 'none'} color="#FFD93D" />
                                                    ))}
                                                </div>
                                            </div>
                                            <span style={{ fontSize: '14px', color: '#718096' }}>{review.date}</span>
                                        </div>
                                        <p style={{ fontSize: '16px', color: '#4A5568', lineHeight: '1.7', marginBottom: '16px' }}>
                                            {review.comment}
                                        </p>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            <button style={{
                                                background: 'white',
                                                border: '2px solid #E2E8F0',
                                                borderRadius: '50px',
                                                padding: '8px 16px',
                                                fontSize: '14px',
                                                fontWeight: '600',
                                                color: '#4A5568',
                                                cursor: 'pointer',
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '6px'
                                            }}>
                                                👍 Helpful ({review.helpful})
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Related Products */}
                <div>
                    <h2 style={{ fontSize: '32px', fontWeight: 'bold', color: '#2D3748', marginBottom: '32px' }}>
                        You May Also Like
                    </h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px' }}>
                        {[1, 2, 3, 4].map((item) => (
                            <div
                                key={item}
                                onClick={() => navigate(`/products/${item}`)}
                                style={{
                                    background: 'white',
                                    borderRadius: '25px',
                                    overflow: 'hidden',
                                    cursor: 'pointer',
                                    border: '4px solid #FFF9F0',
                                    boxShadow: '0 8px 0px rgba(0,0,0,0.08)',
                                    transition: 'all 0.3s ease'
                                }}
                            >
                                <img
                                    src={`https://images.unsplash.com/photo-${1551361415 + item * 1000}-69c87624334f?w=300&h=300&fit=crop`}
                                    alt="Related product"
                                    style={{ width: '100%', height: '200px', objectFit: 'cover' }}
                                />
                                <div style={{ padding: '20px' }}>
                                    <h3 style={{ fontSize: '16px', fontWeight: 'bold', color: '#2D3748', marginBottom: '8px' }}>
                                        Related Toy {item}
                                    </h3>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '12px' }}>
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} size={14} fill="#FFD93D" color="#FFD93D" />
                                        ))}
                                    </div>
                                    <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#E53E3E' }}>
                                        ${(29.99 + item * 10).toFixed(2)}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
