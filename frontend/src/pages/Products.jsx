import { Filter, Grid, Heart, List, Search, ShoppingCart, Star } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Products = () => {
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'

    // Filter states
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategories, setSelectedCategories] = useState([]);
    const [priceRange, setPriceRange] = useState([0, 1000]);
    const [selectedAgeGroups, setSelectedAgeGroups] = useState([]);
    const [selectedRating, setSelectedRating] = useState(0);
    const [sortBy, setSortBy] = useState('popularity');

    // Pagination
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(12);

    // Filter panel visibility
    const [showFilters, setShowFilters] = useState(true);

    const categories = [
        { id: 1, name: 'Baby Care', icon: '👶' },
        { id: 2, name: 'Toys & Games', icon: '🎮' },
        { id: 3, name: 'Art & Craft', icon: '🎨' },
        { id: 4, name: 'Ride Ons & Scooters', icon: '🛴' },
        { id: 5, name: 'Furniture', icon: '🪑' },
        { id: 6, name: 'Baby Gear', icon: '🍼' }
    ];

    const ageGroups = ['0-6 months', '6-12 months', '1-3 years', '3-5 years', '5+ years'];

    useEffect(() => {
        fetchProducts();
    }, []);

    useEffect(() => {
        applyFilters();
    }, [products, searchQuery, selectedCategories, priceRange, selectedAgeGroups, selectedRating, sortBy]);

    const fetchProducts = async () => {
        try {
            // Mock data for design preview
            const mockProducts = [
                {
                    toy_id: 1,
                    name: 'Teddy Bear Plush Toy',
                    price: 29.99,
                    original_price: 39.99,
                    stock: 15,
                    category_id: 1,
                    image_url: 'https://images.unsplash.com/photo-1551361415-69c87624334f?w=400&h=400&fit=crop',
                    rating: 5,
                    reviews: 124,
                    is_new: true,
                    discount: 25,
                    description: 'Soft and cuddly teddy bear perfect for kids'
                },
                {
                    toy_id: 2,
                    name: 'Building Blocks Set',
                    price: 49.99,
                    stock: 8,
                    category_id: 2,
                    image_url: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=400&h=400&fit=crop',
                    rating: 4,
                    reviews: 89,
                    is_new: false,
                    description: 'Creative building blocks for endless fun'
                },
                {
                    toy_id: 3,
                    name: 'Art & Craft Kit',
                    price: 34.99,
                    stock: 20,
                    category_id: 3,
                    image_url: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400&h=400&fit=crop',
                    rating: 5,
                    reviews: 156,
                    is_new: true,
                    description: 'Complete art kit with paints, brushes, and canvas'
                },
                {
                    toy_id: 4,
                    name: 'Remote Control Car',
                    price: 79.99,
                    original_price: 99.99,
                    stock: 5,
                    category_id: 2,
                    image_url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop',
                    rating: 4,
                    reviews: 67,
                    discount: 20,
                    description: 'Fast RC car with LED lights'
                },
                {
                    toy_id: 5,
                    name: 'Wooden Puzzle Set',
                    price: 24.99,
                    stock: 30,
                    category_id: 2,
                    image_url: 'https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?w=400&h=400&fit=crop',
                    rating: 5,
                    reviews: 203,
                    description: 'Educational wooden puzzles for toddlers'
                },
                {
                    toy_id: 6,
                    name: 'Baby Rattle Set',
                    price: 19.99,
                    stock: 0,
                    category_id: 1,
                    image_url: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=400&h=400&fit=crop',
                    rating: 4,
                    reviews: 45,
                    description: 'Colorful rattles for babies'
                },
                {
                    toy_id: 7,
                    name: 'Kids Scooter',
                    price: 89.99,
                    stock: 12,
                    category_id: 4,
                    image_url: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=400&h=400&fit=crop',
                    rating: 5,
                    reviews: 178,
                    is_new: true,
                    description: 'Adjustable height scooter with LED wheels'
                },
                {
                    toy_id: 8,
                    name: 'Dollhouse Playset',
                    price: 129.99,
                    original_price: 159.99,
                    stock: 6,
                    category_id: 2,
                    image_url: 'https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?w=400&h=400&fit=crop',
                    rating: 5,
                    reviews: 234,
                    discount: 19,
                    description: 'Beautiful 3-story dollhouse with furniture'
                },
                {
                    toy_id: 9,
                    name: 'Musical Keyboard',
                    price: 59.99,
                    stock: 18,
                    category_id: 2,
                    image_url: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400&h=400&fit=crop',
                    rating: 4,
                    reviews: 92,
                    description: 'Electronic keyboard with 37 keys'
                },
                {
                    toy_id: 10,
                    name: 'Stuffed Unicorn',
                    price: 39.99,
                    stock: 25,
                    category_id: 1,
                    image_url: 'https://images.unsplash.com/photo-1551361415-69c87624334f?w=400&h=400&fit=crop',
                    rating: 5,
                    reviews: 312,
                    is_new: true,
                    description: 'Magical unicorn plush toy'
                },
                {
                    toy_id: 11,
                    name: 'LEGO City Set',
                    price: 99.99,
                    stock: 10,
                    category_id: 2,
                    image_url: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=400&h=400&fit=crop',
                    rating: 5,
                    reviews: 445,
                    description: 'Complete LEGO city building set'
                },
                {
                    toy_id: 12,
                    name: 'Play Kitchen Set',
                    price: 149.99,
                    stock: 7,
                    category_id: 5,
                    image_url: 'https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?w=400&h=400&fit=crop',
                    rating: 4,
                    reviews: 167,
                    description: 'Wooden play kitchen with accessories'
                }
            ];

            setProducts(mockProducts);
            setFilteredProducts(mockProducts);

            // Uncomment below to use real API
            // const response = await inventoryAPI.getAll();
            // console.log('Products response:', response.data);
            // const productsData = Array.isArray(response.data.data) ? response.data.data : [];
            // setProducts(productsData);
            // setFilteredProducts(productsData);
        } catch (error) {
            console.error('Error fetching products:', error);
            setProducts([]);
        } finally {
            setLoading(false);
        }
    };

    const applyFilters = () => {
        let filtered = [...products];

        // Search filter
        if (searchQuery) {
            filtered = filtered.filter(product =>
                product.name.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        // Category filter
        if (selectedCategories.length > 0) {
            filtered = filtered.filter(product =>
                selectedCategories.includes(product.category_id)
            );
        }

        // Price range filter
        filtered = filtered.filter(product =>
            product.price >= priceRange[0] && product.price <= priceRange[1]
        );

        // Rating filter
        if (selectedRating > 0) {
            filtered = filtered.filter(product =>
                (product.rating || 0) >= selectedRating
            );
        }

        // Sorting
        switch (sortBy) {
            case 'price-low':
                filtered.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                filtered.sort((a, b) => b.price - a.price);
                break;
            case 'newest':
                filtered.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
                break;
            case 'rating':
                filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0));
                break;
            default: // popularity
                break;
        }

        setFilteredProducts(filtered);
        setCurrentPage(1);
    };

    const clearAllFilters = () => {
        setSearchQuery('');
        setSelectedCategories([]);
        setPriceRange([0, 1000]);
        setSelectedAgeGroups([]);
        setSelectedRating(0);
    };

    const toggleCategory = (categoryId) => {
        setSelectedCategories(prev =>
            prev.includes(categoryId)
                ? prev.filter(id => id !== categoryId)
                : [...prev, categoryId]
        );
    };

    const toggleAgeGroup = (age) => {
        setSelectedAgeGroups(prev =>
            prev.includes(age)
                ? prev.filter(a => a !== age)
                : [...prev, age]
        );
    };

    // Pagination
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentProducts = filteredProducts.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

    const paginate = (pageNumber) => setCurrentPage(pageNumber);

    return (
        <div style={{ fontFamily: 'Fredoka, sans-serif', minHeight: '100vh', background: '#FFF9F0' }}>
            {/* Hero Section */}
            <section style={{
                background: 'linear-gradient(135deg, #E53E3E 0%, #FF6B47 100%)',
                padding: '60px 20px',
                textAlign: 'center',
                color: 'white'
            }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                    <h1 style={{ fontSize: '48px', fontWeight: 'bold', marginBottom: '16px' }}>
                        Discover Amazing Toys 🎁
                    </h1>
                    <p style={{ fontSize: '20px', marginBottom: '32px' }}>
                        Find the perfect toy for your little one
                    </p>

                    {/* Search Bar */}
                    <div style={{ maxWidth: '600px', margin: '0 auto', position: 'relative' }}>
                        <input
                            type="text"
                            placeholder="Search for toys..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            style={{
                                width: '100%',
                                padding: '16px 50px 16px 20px',
                                fontSize: '16px',
                                border: 'none',
                                borderRadius: '50px',
                                outline: 'none',
                                fontFamily: 'Fredoka, sans-serif'
                            }}
                        />
                        <Search style={{ position: 'absolute', right: '20px', top: '50%', transform: 'translateY(-50%)', color: '#999' }} size={20} />
                    </div>
                </div>
            </section>

            {/* Main Content */}
            <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '40px 20px' }}>
                <div style={{ display: 'flex', gap: '32px', alignItems: 'flex-start' }}>
                    {/* Sidebar Filters */}
                    {showFilters && (
                        <aside style={{
                            width: '280px',
                            flexShrink: 0,
                            position: 'sticky',
                            top: '100px'
                        }}>
                            <div style={{
                                background: 'white',
                                borderRadius: '25px',
                                padding: '24px',
                                boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
                            }}>
                                {/* Filter Header */}
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                                    <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: '#2D3748', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <Filter size={20} /> Filters
                                    </h3>
                                    <button
                                        onClick={clearAllFilters}
                                        style={{
                                            background: 'none',
                                            border: 'none',
                                            color: '#E53E3E',
                                            fontSize: '14px',
                                            fontWeight: '600',
                                            cursor: 'pointer'
                                        }}
                                    >
                                        Clear All
                                    </button>
                                </div>

                                {/* Categories */}
                                <div style={{ marginBottom: '24px' }}>
                                    <h4 style={{ fontSize: '16px', fontWeight: '600', color: '#2D3748', marginBottom: '12px' }}>
                                        Categories
                                    </h4>
                                    {categories.map(category => (
                                        <label key={category.id} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px', cursor: 'pointer' }}>
                                            <input
                                                type="checkbox"
                                                checked={selectedCategories.includes(category.id)}
                                                onChange={() => toggleCategory(category.id)}
                                                style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                                            />
                                            <span style={{ fontSize: '14px', color: '#4A5568' }}>
                                                {category.icon} {category.name}
                                            </span>
                                        </label>
                                    ))}
                                </div>

                                {/* Price Range */}
                                <div style={{ marginBottom: '24px' }}>
                                    <h4 style={{ fontSize: '16px', fontWeight: '600', color: '#2D3748', marginBottom: '12px' }}>
                                        Price Range
                                    </h4>
                                    <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                                        <input
                                            type="number"
                                            value={priceRange[0]}
                                            onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                                            style={{
                                                width: '80px',
                                                padding: '8px',
                                                border: '2px solid #FFE5E5',
                                                borderRadius: '10px',
                                                fontSize: '14px'
                                            }}
                                        />
                                        <span>-</span>
                                        <input
                                            type="number"
                                            value={priceRange[1]}
                                            onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                                            style={{
                                                width: '80px',
                                                padding: '8px',
                                                border: '2px solid #FFE5E5',
                                                borderRadius: '10px',
                                                fontSize: '14px'
                                            }}
                                        />
                                    </div>
                                </div>

                                {/* Age Groups */}
                                <div style={{ marginBottom: '24px' }}>
                                    <h4 style={{ fontSize: '16px', fontWeight: '600', color: '#2D3748', marginBottom: '12px' }}>
                                        Age Groups
                                    </h4>
                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                        {ageGroups.map(age => (
                                            <button
                                                key={age}
                                                onClick={() => toggleAgeGroup(age)}
                                                style={{
                                                    padding: '8px 16px',
                                                    borderRadius: '50px',
                                                    border: selectedAgeGroups.includes(age) ? '2px solid #E53E3E' : '2px solid #E2E8F0',
                                                    background: selectedAgeGroups.includes(age) ? '#FFE5E5' : 'white',
                                                    color: selectedAgeGroups.includes(age) ? '#E53E3E' : '#4A5568',
                                                    fontSize: '13px',
                                                    fontWeight: '600',
                                                    cursor: 'pointer',
                                                    transition: 'all 0.3s ease'
                                                }}
                                            >
                                                {age}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Rating Filter */}
                                <div>
                                    <h4 style={{ fontSize: '16px', fontWeight: '600', color: '#2D3748', marginBottom: '12px' }}>
                                        Minimum Rating
                                    </h4>
                                    {[4, 3, 2, 1].map(rating => (
                                        <button
                                            key={rating}
                                            onClick={() => setSelectedRating(rating)}
                                            style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '8px',
                                                width: '100%',
                                                padding: '8px',
                                                marginBottom: '8px',
                                                background: selectedRating === rating ? '#FFE5E5' : 'transparent',
                                                border: 'none',
                                                borderRadius: '10px',
                                                cursor: 'pointer',
                                                transition: 'all 0.3s ease'
                                            }}
                                        >
                                            {[...Array(rating)].map((_, i) => (
                                                <Star key={i} size={16} fill="#FFD93D" color="#FFD93D" />
                                            ))}
                                            <span style={{ fontSize: '14px', color: '#4A5568' }}>& Up</span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </aside>
                    )}

                    {/* Products Grid */}
                    <main style={{ flex: 1 }}>
                        {/* Toolbar */}
                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            marginBottom: '24px',
                            flexWrap: 'wrap',
                            gap: '16px'
                        }}>
                            <div>
                                <p style={{ fontSize: '16px', color: '#4A5568', fontWeight: '600' }}>
                                    Showing {indexOfFirstItem + 1}-{Math.min(indexOfLastItem, filteredProducts.length)} of {filteredProducts.length} products
                                </p>
                            </div>

                            <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                                {/* View Mode Toggle */}
                                <div style={{ display: 'flex', gap: '8px' }}>
                                    <button
                                        onClick={() => setViewMode('grid')}
                                        style={{
                                            padding: '10px',
                                            background: viewMode === 'grid' ? '#E53E3E' : 'white',
                                            color: viewMode === 'grid' ? 'white' : '#4A5568',
                                            border: '2px solid #E2E8F0',
                                            borderRadius: '10px',
                                            cursor: 'pointer'
                                        }}
                                    >
                                        <Grid size={20} />
                                    </button>
                                    <button
                                        onClick={() => setViewMode('list')}
                                        style={{
                                            padding: '10px',
                                            background: viewMode === 'list' ? '#E53E3E' : 'white',
                                            color: viewMode === 'list' ? 'white' : '#4A5568',
                                            border: '2px solid #E2E8F0',
                                            borderRadius: '10px',
                                            cursor: 'pointer'
                                        }}
                                    >
                                        <List size={20} />
                                    </button>
                                </div>

                                {/* Sort Dropdown */}
                                <select
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value)}
                                    style={{
                                        padding: '10px 16px',
                                        border: '2px solid #E2E8F0',
                                        borderRadius: '10px',
                                        fontSize: '14px',
                                        fontWeight: '600',
                                        cursor: 'pointer',
                                        fontFamily: 'Fredoka, sans-serif'
                                    }}
                                >
                                    <option value="popularity">Sort by: Popularity</option>
                                    <option value="price-low">Price: Low to High</option>
                                    <option value="price-high">Price: High to Low</option>
                                    <option value="newest">Newest First</option>
                                    <option value="rating">Highest Rated</option>
                                </select>

                                {/* Items Per Page */}
                                <select
                                    value={itemsPerPage}
                                    onChange={(e) => setItemsPerPage(Number(e.target.value))}
                                    style={{
                                        padding: '10px 16px',
                                        border: '2px solid #E2E8F0',
                                        borderRadius: '10px',
                                        fontSize: '14px',
                                        fontWeight: '600',
                                        cursor: 'pointer',
                                        fontFamily: 'Fredoka, sans-serif'
                                    }}
                                >
                                    <option value={12}>12 per page</option>
                                    <option value={24}>24 per page</option>
                                    <option value={48}>48 per page</option>
                                </select>
                            </div>
                        </div>

                        {/* Loading State */}
                        {loading ? (
                            <div style={{ textAlign: 'center', padding: '60px 20px' }}>
                                <div style={{
                                    width: '60px',
                                    height: '60px',
                                    border: '6px solid #FFE5E5',
                                    borderTop: '6px solid #E53E3E',
                                    borderRadius: '50%',
                                    animation: 'spin 1s linear infinite',
                                    margin: '0 auto 20px'
                                }} />
                                <p style={{ fontSize: '18px', color: '#4A5568' }}>Loading amazing toys...</p>
                                <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
                            </div>
                        ) : currentProducts.length === 0 ? (
                            /* Empty State */
                            <div style={{ textAlign: 'center', padding: '60px 20px' }}>
                                <div style={{ fontSize: '80px', marginBottom: '20px' }}>📦</div>
                                <h3 style={{ fontSize: '28px', fontWeight: 'bold', color: '#2D3748', marginBottom: '12px' }}>
                                    No products found
                                </h3>
                                <p style={{ fontSize: '16px', color: '#4A5568', marginBottom: '24px' }}>
                                    Try adjusting your filters or search query
                                </p>
                                <button
                                    onClick={clearAllFilters}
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
                                    Clear All Filters
                                </button>
                            </div>
                        ) : (
                            /* Products Grid/List */
                            <>
                                <div style={{
                                    display: 'grid',
                                    gridTemplateColumns: viewMode === 'grid' ? 'repeat(auto-fill, minmax(260px, 1fr))' : '1fr',
                                    gap: '24px',
                                    marginBottom: '40px'
                                }}>
                                    {currentProducts.map(product => (
                                        <ProductCard key={product.toy_id} product={product} viewMode={viewMode} navigate={navigate} addToCart={addToCart} />
                                    ))}
                                </div>

                                {/* Pagination */}
                                {totalPages > 1 && (
                                    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', marginTop: '40px' }}>
                                        <button
                                            onClick={() => paginate(currentPage - 1)}
                                            disabled={currentPage === 1}
                                            style={{
                                                padding: '10px 20px',
                                                background: currentPage === 1 ? '#E2E8F0' : 'white',
                                                color: currentPage === 1 ? '#A0AEC0' : '#E53E3E',
                                                border: '2px solid #E2E8F0',
                                                borderRadius: '10px',
                                                fontSize: '14px',
                                                fontWeight: '600',
                                                cursor: currentPage === 1 ? 'not-allowed' : 'pointer'
                                            }}
                                        >
                                            Previous
                                        </button>

                                        {[...Array(totalPages)].map((_, index) => {
                                            const pageNumber = index + 1;
                                            if (
                                                pageNumber === 1 ||
                                                pageNumber === totalPages ||
                                                (pageNumber >= currentPage - 1 && pageNumber <= currentPage + 1)
                                            ) {
                                                return (
                                                    <button
                                                        key={pageNumber}
                                                        onClick={() => paginate(pageNumber)}
                                                        style={{
                                                            padding: '10px 16px',
                                                            background: currentPage === pageNumber ? '#E53E3E' : 'white',
                                                            color: currentPage === pageNumber ? 'white' : '#4A5568',
                                                            border: '2px solid #E2E8F0',
                                                            borderRadius: '10px',
                                                            fontSize: '14px',
                                                            fontWeight: '600',
                                                            cursor: 'pointer'
                                                        }}
                                                    >
                                                        {pageNumber}
                                                    </button>
                                                );
                                            } else if (pageNumber === currentPage - 2 || pageNumber === currentPage + 2) {
                                                return <span key={pageNumber}>...</span>;
                                            }
                                            return null;
                                        })}

                                        <button
                                            onClick={() => paginate(currentPage + 1)}
                                            disabled={currentPage === totalPages}
                                            style={{
                                                padding: '10px 20px',
                                                background: currentPage === totalPages ? '#E2E8F0' : 'white',
                                                color: currentPage === totalPages ? '#A0AEC0' : '#E53E3E',
                                                border: '2px solid #E2E8F0',
                                                borderRadius: '10px',
                                                fontSize: '14px',
                                                fontWeight: '600',
                                                cursor: currentPage === totalPages ? 'not-allowed' : 'pointer'
                                            }}
                                        >
                                            Next
                                        </button>
                                    </div>
                                )}
                            </>
                        )}
                    </main>
                </div>
            </div>
        </div>
    );
};

// Product Card Component
const ProductCard = ({ product, viewMode, navigate, addToCart }) => {
    const [isHovered, setIsHovered] = useState(false);
    const [isWishlisted, setIsWishlisted] = useState(false);

    const handleAddToCart = async (e) => {
        e.stopPropagation();
        const success = await addToCart(product, 1);
        if (success) {
            alert(`Added ${product.name} to cart!`);
        }
    };

    const handleWishlist = (e) => {
        e.stopPropagation();
        setIsWishlisted(!isWishlisted);
    };

    const getStockStatus = () => {
        if (product.stock === 0) return { text: 'Out of Stock', color: '#E53E3E' };
        if (product.stock < 10) return { text: `Only ${product.stock} left!`, color: '#DD6B20' };
        return { text: 'In Stock', color: '#48BB78' };
    };

    const stockStatus = getStockStatus();

    if (viewMode === 'list') {
        return (
            <div
                onClick={() => navigate(`/products/${product.toy_id}`)}
                style={{
                    background: 'white',
                    borderRadius: '20px',
                    padding: '20px',
                    display: 'flex',
                    gap: '20px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    transform: isHovered ? 'translateY(-4px)' : 'translateY(0)',
                    border: '3px solid #FFF9F0'
                }}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
            >
                <img
                    src={product.image_url || 'https://via.placeholder.com/150'}
                    alt={product.name}
                    style={{
                        width: '150px',
                        height: '150px',
                        objectFit: 'cover',
                        borderRadius: '15px'
                    }}
                />
                <div style={{ flex: 1 }}>
                    <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: '#2D3748', marginBottom: '8px' }}>
                        {product.name}
                    </h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                        {[...Array(5)].map((_, i) => (
                            <Star key={i} size={16} fill={i < (product.rating || 4) ? '#FFD93D' : 'none'} color="#FFD93D" />
                        ))}
                        <span style={{ fontSize: '14px', color: '#718096' }}>({product.reviews || 0} reviews)</span>
                    </div>
                    <p style={{ fontSize: '14px', color: '#4A5568', marginBottom: '12px' }}>
                        {product.description || 'Amazing toy for kids of all ages!'}
                    </p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <span style={{ fontSize: '24px', fontWeight: 'bold', color: '#E53E3E' }}>
                            ${product.price}
                        </span>
                        <span style={{ fontSize: '14px', fontWeight: '600', color: stockStatus.color }}>
                            {stockStatus.text}
                        </span>
                    </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', justifyContent: 'center' }}>
                    <button
                        onClick={handleWishlist}
                        style={{
                            width: '48px',
                            height: '48px',
                            borderRadius: '50%',
                            background: isWishlisted ? '#FFE5E5' : 'white',
                            border: '2px solid #FFE5E5',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer'
                        }}
                    >
                        <Heart size={20} fill={isWishlisted ? '#E53E3E' : 'none'} color="#E53E3E" />
                    </button>
                    <button
                        onClick={handleAddToCart}
                        disabled={product.stock === 0}
                        style={{
                            padding: '12px 24px',
                            background: product.stock === 0 ? '#E2E8F0' : 'linear-gradient(135deg, #E53E3E, #FF6B47)',
                            color: 'white',
                            border: 'none',
                            borderRadius: '50px',
                            fontSize: '14px',
                            fontWeight: 'bold',
                            cursor: product.stock === 0 ? 'not-allowed' : 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            boxShadow: product.stock === 0 ? 'none' : '0 4px 0px #C53030'
                        }}
                    >
                        <ShoppingCart size={16} />
                        Add to Cart
                    </button>
                </div>
            </div>
        );
    }

    // Grid View
    return (
        <div
            onClick={() => navigate(`/products/${product.toy_id}`)}
            style={{
                background: 'white',
                borderRadius: '25px',
                overflow: 'hidden',
                boxShadow: '0 8px 0px rgba(0,0,0,0.08)',
                transition: 'all 0.3s ease',
                cursor: 'pointer',
                position: 'relative',
                border: '4px solid #FFF9F0',
                transform: isHovered ? 'translateY(-8px) rotate(-1deg)' : 'translateY(0)',
            }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Image Container */}
            <div style={{ position: 'relative', overflow: 'hidden' }}>
                <img
                    src={product.image_url || 'https://via.placeholder.com/300'}
                    alt={product.name}
                    style={{
                        width: '100%',
                        height: '240px',
                        objectFit: 'cover',
                        transition: 'transform 0.3s ease',
                        transform: isHovered ? 'scale(1.1)' : 'scale(1)'
                    }}
                />

                {/* Badges */}
                <div style={{ position: 'absolute', top: '12px', left: '12px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {product.is_new && (
                        <span style={{
                            background: '#FFD93D',
                            color: '#2D3748',
                            padding: '6px 12px',
                            borderRadius: '50px',
                            fontSize: '12px',
                            fontWeight: 'bold'
                        }}>
                            NEW
                        </span>
                    )}
                    {product.discount && (
                        <span style={{
                            background: '#E53E3E',
                            color: 'white',
                            padding: '6px 12px',
                            borderRadius: '50px',
                            fontSize: '12px',
                            fontWeight: 'bold'
                        }}>
                            -{product.discount}%
                        </span>
                    )}
                </div>

                {/* Wishlist Button */}
                <button
                    onClick={handleWishlist}
                    style={{
                        position: 'absolute',
                        top: '12px',
                        right: '12px',
                        width: '40px',
                        height: '40px',
                        borderRadius: '50%',
                        background: 'white',
                        border: 'none',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
                        transition: 'all 0.3s ease',
                        opacity: isHovered ? 1 : 0
                    }}
                >
                    <Heart size={18} fill={isWishlisted ? '#E53E3E' : 'none'} color="#E53E3E" />
                </button>

                {/* Stock Status */}
                <div style={{
                    position: 'absolute',
                    bottom: '12px',
                    left: '12px',
                    background: 'white',
                    padding: '6px 12px',
                    borderRadius: '50px',
                    fontSize: '12px',
                    fontWeight: 'bold',
                    color: stockStatus.color
                }}>
                    {stockStatus.text}
                </div>
            </div>

            {/* Product Info */}
            <div style={{ padding: '20px' }}>
                <h3 style={{
                    fontSize: '16px',
                    fontWeight: 'bold',
                    color: '#2D3748',
                    marginBottom: '8px',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap'
                }}>
                    {product.name}
                </h3>

                {/* Rating */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '12px' }}>
                    {[...Array(5)].map((_, i) => (
                        <Star key={i} size={14} fill={i < (product.rating || 4) ? '#FFD93D' : 'none'} color="#FFD93D" />
                    ))}
                    <span style={{ fontSize: '12px', color: '#718096', marginLeft: '4px' }}>
                        ({product.reviews || 0})
                    </span>
                </div>

                {/* Price */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                    <span style={{ fontSize: '24px', fontWeight: 'bold', color: '#E53E3E' }}>
                        ${product.price}
                    </span>
                    {product.original_price && (
                        <span style={{ fontSize: '16px', color: '#A0AEC0', textDecoration: 'line-through' }}>
                            ${product.original_price}
                        </span>
                    )}
                </div>

                {/* Add to Cart Button */}
                <button
                    onClick={handleAddToCart}
                    disabled={product.stock === 0}
                    style={{
                        width: '100%',
                        padding: '12px',
                        background: product.stock === 0 ? '#E2E8F0' : 'linear-gradient(135deg, #E53E3E, #FF6B47)',
                        color: 'white',
                        border: 'none',
                        borderRadius: '50px',
                        fontSize: '14px',
                        fontWeight: 'bold',
                        cursor: product.stock === 0 ? 'not-allowed' : 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px',
                        transition: 'all 0.3s ease',
                        boxShadow: product.stock === 0 ? 'none' : '0 4px 0px #C53030',
                        opacity: isHovered ? 1 : 0.9
                    }}
                >
                    <ShoppingCart size={16} />
                    {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                </button>
            </div>
        </div>
    );
};

export default Products;
