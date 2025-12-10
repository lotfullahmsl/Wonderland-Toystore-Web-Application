import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingCart, Filter, ChevronLeft, ChevronRight, ChevronDown } from 'lucide-react';
import './ProductCatalog.css';

// Mock products data (in real app, fetch from API)
const mockProducts = [
  { id: 1, name: 'Magic Unicorn Plush', category: 'girls', price: 19.99, image: 'https://toyland.com.pk/cdn/shop/files/Untitleddesign_1170x.webp?v=1754702483', rating: 4.8 },
  { id: 2, name: 'Dancing Cactus Toy', category: 'toddlers', price: 24.99, image: 'https://toyland.com.pk/cdn/shop/products/4f72ef407a93fc57fceafc9f29d1ea42_540x_86c55a48-02c1-4e37-b9c6-44d17910c4d4_290x.gif?v=1754942212', rating: 4.7 },
  { id: 3, name: 'Hot Wheels Car Set', category: 'boys', price: 14.99, image: 'https://toyland.com.pk/cdn/shop/files/4b9cf3cb55d122c5df071298949a4d79.jpg_720x720q80_720x.webp?v=1754704278', rating: 4.9 },
  { id: 4, name: 'LCD Drawing Tablet', category: 'toddlers', price: 29.99, image: 'https://toyland.com.pk/cdn/shop/files/8-5-inch-lcd-writing-tablet-pad-paperless-digital-write-drawing-dssplt-1807-21-dssplt_16_570x.webp?v=1754942925', rating: 4.6 },
  { id: 5, name: 'Rubik\'s Cube Puzzle', category: 'best-sellers', price: 16.99, image: 'https://toyland.com.pk/cdn/shop/files/photo-1567646303972-f7de3a9c0a05_940x.webp?v=1754948223', rating: 4.9 },
  { id: 6, name: 'Toy Car Collection', category: 'boys', price: 22.99, image: 'https://toyland.com.pk/cdn/shop/files/834a225a801be83568b1ee6b6d6cb32f.jpg_720x720q80_720x.webp?v=1754952033', rating: 4.8 },
  { id: 7, name: 'Handmade Doll', category: 'girls', price: 18.99, image: 'https://toyland.com.pk/cdn/shop/files/WhatsAppImage2025-07-20at3.48.28PM_1270x.webp?v=1754704450', rating: 4.7 },
  { id: 8, name: 'Building Blocks Set', category: 'toddlers', price: 34.99, image: 'https://toyland.com.pk/cdn/shop/files/4b9cf3cb55d122c5df071298949a4d79.jpg_720x720q80_720x.webp?v=1754704278', rating: 4.5 },
  // Add more for pagination demo
  { id: 9, name: 'Superhero Figure', category: 'boys', price: 21.99, image: 'https://toyland.com.pk/cdn/shop/files/photo-1567646303972-f7de3a9c0a05_940x.webp?v=1754948223', rating: 4.8 },
  { id: 10, name: 'Educational Puzzle', category: 'best-sellers', price: 12.99, image: 'https://toyland.com.pk/cdn/shop/files/8-5-inch-lcd-writing-tablet-pad-paperless-digital-write-drawing-dssplt-1807-21-dssplt_16_570x.webp?v=1754942925', rating: 4.6 },
  { id: 11, name: 'Princess Doll Set', category: 'girls', price: 28.99, image: 'https://toyland.com.pk/cdn/shop/files/Untitleddesign_1170x.webp?v=1754702483', rating: 4.9 },
  { id: 12, name: 'Soft Toy Bunny', category: 'toddlers', price: 15.99, image: 'https://toyland.com.pk/cdn/shop/files/WhatsAppImage2025-07-20at3.48.28PM_1270x.webp?v=1754704450', rating: 4.7 },
];

const categories = ['All', 'Girls Toys', 'Boys Toys', 'Toddlers', 'Best Sellers'];

const ProductCatalog = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState(mockProducts);
  const [filteredProducts, setFilteredProducts] = useState(mockProducts);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState('name'); // 'name', 'price-asc', 'price-desc', 'rating'
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'All');
  const [priceRange, setPriceRange] = useState({ min: 0, max: 50 });
  const productsPerPage = 8;

  useEffect(() => {
    let filtered = [...products];

    // Category filter
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(p => p.category === selectedCategory.toLowerCase().replace(' ', '-'));
    }

    // Price filter
    filtered = filtered.filter(p => p.price >= priceRange.min && p.price <= priceRange.max);

    // Sort
    filtered.sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return a.name.localeCompare(b.name);
    });

    setFilteredProducts(filtered);
    setCurrentPage(1);
    setSearchParams({ category: selectedCategory }); // Update URL
  }, [selectedCategory, priceRange, sortBy, products, setSearchParams]);

  const paginatedProducts = filteredProducts.slice((currentPage - 1) * productsPerPage, currentPage * productsPerPage);
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  const handleAddToCart = (productId) => {
    // Mock add to cart
    alert(`Added ${products.find(p => p.id === productId)?.name} to cart!`);
    // In real app, dispatch to Redux/context
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  return (
    <div className="catalog-page">
      <div className="container">
        {/* Header */}
        <motion.div 
          className="catalog-header"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1>Product Catalog</h1>
          <p>Discover our amazing collection of toys!</p>
        </motion.div>

        {/* Filters */}
        <motion.section 
          className="filters-section"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="filters-container">
            {/* Category Filter */}
            <div className="filter-group">
              <label>Category</label>
              <div className="dropdown-filter">
                <select 
                  value={selectedCategory} 
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="filter-select"
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
                <ChevronDown size={20} className="dropdown-icon" />
              </div>
            </div>

            {/* Price Slider */}
            <div className="filter-group">
              <label>Price Range: ${priceRange.min} - ${priceRange.max}</label>
              <div className="price-slider">
                <input
                  type="range"
                  min="0"
                  max="50"
                  value={priceRange.max}
                  onChange={(e) => setPriceRange({ ...priceRange, max: parseInt(e.target.value) })}
                  className="slider"
                />
                <input
                  type="range"
                  min="0"
                  max="50"
                  value={priceRange.min}
                  onChange={(e) => setPriceRange({ ...priceRange, min: parseInt(e.target.value) })}
                  className="slider"
                />
              </div>
            </div>

            {/* Sort Options */}
            <div className="filter-group">
              <label>Sort By</label>
              <div className="dropdown-filter">
                <select 
                  value={sortBy} 
                  onChange={(e) => setSortBy(e.target.value)}
                  className="filter-select"
                >
                  <option value="name">Name A-Z</option>
                  <option value="price-asc">Price Low-High</option>
                  <option value="price-desc">Price High-Low</option>
                  <option value="rating">Rating High-Low</option>
                </select>
                <ChevronDown size={20} className="dropdown-icon" />
              </div>
            </div>
          </div>
        </motion.section>

        {/* Products Grid */}
        <motion.section 
          className="products-section"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="products-header">
            <h2>{filteredProducts.length} Products Found</h2>
          </div>
          <div className="products-grid">
            {paginatedProducts.map((product, index) => (
              <motion.div
                key={product.id}
                className="product-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ scale: 1.02, y: -4 }}
              >
                <img src={product.image} alt={product.name} loading="lazy" />
                <div className="product-content">
                  <h3>{product.name}</h3>
                  <div className="product-meta">
                    <span className="price">${product.price}</span>
                    <div className="rating">
                      <Star size={16} fill="currentColor" />
                      <span>{product.rating}</span>
                    </div>
                  </div>
                  <button onClick={() => handleAddToCart(product.id)} className="add-to-cart-btn">
                    <ShoppingCart size={18} /> Add to Cart
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="pagination">
              <button 
                onClick={() => handlePageChange(currentPage - 1)} 
                disabled={currentPage === 1}
                className="pag-btn prev"
              >
                <ChevronLeft size={20} /> Prev
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                <button
                  key={page}
                  onClick={() => handlePageChange(page)}
                  className={currentPage === page ? 'pag-btn active' : 'pag-btn'}
                >
                  {page}
                </button>
              ))}
              <button 
                onClick={() => handlePageChange(currentPage + 1)} 
                disabled={currentPage === totalPages}
                className="pag-btn next"
              >
                Next <ChevronRight size={20} />
              </button>
            </div>
          )}
        </motion.section>
      </div>
    </div>
  );
};

export default ProductCatalog;