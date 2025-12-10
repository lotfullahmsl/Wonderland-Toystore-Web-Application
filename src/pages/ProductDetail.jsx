import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Minus, Plus, ShoppingCart } from 'lucide-react';
import './ProductDetail.css';

// Mock product data (in real app, fetch from API based on ID)
const mockProduct = {
  id: 1,
  name: 'Magic Unicorn Plush',
  price: 19.99,
  description: 'A magical unicorn plush toy that sparkles under light, perfect for imaginative play. Soft, huggable, and made from eco-friendly materials.',
  images: [
    'https://toyland.com.pk/cdn/shop/files/Untitleddesign_1170x.webp?v=1754702483',
    'https://toyland.com.pk/cdn/shop/files/photo-1567646303972-f7de3a9c0a05_940x.webp?v=1754948223',
    'https://toyland.com.pk/cdn/shop/files/834a225a801be83568b1ee6b6d6cb32f.jpg_720x720q80_720x.webp?v=1754952033',
    'https://toyland.com.pk/cdn/shop/files/WhatsAppImage2025-07-20at3.48.28PM_1270x.webp?v=1754704450'
  ],
  rating: 4.8,
  reviews: 127,
  attributes: [
    { key: 'Age Range', value: '3+ years' },
    { key: 'Material', value: 'Eco-friendly polyester' },
    { key: 'Size', value: '12 inches' },
    { key: 'Category', value: 'Girls Toys' }
  ]
};

// Mock related products (filter from mockProducts excluding current)
const mockRelatedProducts = [
  { id: 2, name: 'Dancing Cactus Toy', image: 'https://toyland.com.pk/cdn/shop/products/4f72ef407a93fc57fceafc9f29d1ea42_540x_86c55a48-02c1-4e37-b9c6-44d17910c4d4_290x.gif?v=1754942212', price: 24.99, rating: 4.7 },
  { id: 3, name: 'Hot Wheels Car Set', image: 'https://toyland.com.pk/cdn/shop/files/4b9cf3cb55d122c5df071298949a4d79.jpg_720x720q80_720x.webp?v=1754704278', price: 14.99, rating: 4.9 },
  { id: 7, name: 'Handmade Doll', image: 'https://toyland.com.pk/cdn/shop/files/WhatsAppImage2025-07-20at3.48.28PM_1270x.webp?v=1754704450', price: 18.99, rating: 4.7 },
  { id: 5, name: 'Rubik\'s Cube Puzzle', image: 'https://toyland.com.pk/cdn/shop/files/photo-1567646303972-f7de3a9c0a05_940x.webp?v=1754948223', price: 16.99, rating: 4.9 },
];

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    // Simulate fetching product by ID
    // In real app: fetch(`/api/products/${id}`)
    if (id !== mockProduct.id.toString()) {
      // Handle not found or redirect
      return;
    }
  }, [id]);

  const handleAddToCart = () => {
    // Mock add to cart with quantity
    alert(`Added ${quantity} x ${mockProduct.name} to cart!`);
    // In real app, dispatch to Redux/context
  };

  const handleBack = () => {
    navigate(-1); // Go back in browser history
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % mockProduct.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + mockProduct.images.length) % mockProduct.images.length);
  };

  const selectImage = (index) => {
    setCurrentImageIndex(index);
  };

  const incrementQuantity = () => setQuantity((prev) => Math.min(prev + 1, 99));
  const decrementQuantity = () => setQuantity((prev) => Math.max(prev - 1, 1));

  return (
    <div className="product-detail-page">
      <div className="container">
        {/* Breadcrumb */}
        <motion.div 
          className="breadcrumb"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <button onClick={handleBack} className="breadcrumb-link">
            <ChevronLeft size={16} /> Back to Catalog
          </button>
        </motion.div>

        {/* Main Product Section */}
        <motion.section 
          className="product-main"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="image-gallery">
            {/* Thumbnails */}
            <div className="thumbnails">
              {mockProduct.images.map((img, index) => (
                <motion.img
                  key={index}
                  src={img}
                  alt={`${mockProduct.name} - ${index + 1}`}
                  className={currentImageIndex === index ? 'active' : ''}
                  onClick={() => selectImage(index)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  loading="lazy"
                />
              ))}
            </div>
            {/* Main Image */}
            <div className="main-image">
              <img src={mockProduct.images[currentImageIndex]} alt={mockProduct.name} />
              <button className="nav-btn prev" onClick={prevImage}>
                <ChevronLeft size={24} />
              </button>
              <button className="nav-btn next" onClick={nextImage}>
                <ChevronRight size={24} />
              </button>
            </div>
          </div>

          <div className="product-info">
            <h1>{mockProduct.name}</h1>
            <div className="rating-section">
              <div className="rating">
                <Star size={20} fill="currentColor" />
                <span>{mockProduct.rating} ({mockProduct.reviews} reviews)</span>
              </div>
            </div>
            <div className="price">${mockProduct.price.toFixed(2)}</div>
            
            <p className="description">{mockProduct.description}</p>

            {/* Attributes */}
            <div className="attributes">
              <h3>Product Details</h3>
              <dl>
                {mockProduct.attributes.map((attr, index) => (
                  <div key={index} className="attr-item">
                    <dt>{attr.key}:</dt>
                    <dd>{attr.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Add to Cart */}
            <div className="add-to-cart-section">
              <div className="quantity-selector">
                <button onClick={decrementQuantity} className="qty-btn">
                  <Minus size={16} />
                </button>
                <span className="qty-value">{quantity}</span>
                <button onClick={incrementQuantity} className="qty-btn">
                  <Plus size={16} />
                </button>
              </div>
              <button onClick={handleAddToCart} className="add-to-cart-btn">
                <ShoppingCart size={20} /> Add to Cart - ${ (mockProduct.price * quantity).toFixed(2) }
              </button>
            </div>
          </div>
        </motion.section>

        {/* Related Products */}
        <motion.section 
          className="related-products"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h2>Related Products</h2>
          <div className="related-grid">
            {mockRelatedProducts.map((product, index) => (
              <motion.div
                key={product.id}
                className="related-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <Link to={`/product/${product.id}`} className="related-link">
                  <img src={product.image} alt={product.name} loading="lazy" />
                  <div className="related-content">
                    <h3>{product.name}</h3>
                    <div className="related-meta">
                      <span className="related-price">${product.price.toFixed(2)}</span>
                      <div className="related-rating">
                        <Star size={16} fill="currentColor" />
                        <span>{product.rating}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default ProductDetail;