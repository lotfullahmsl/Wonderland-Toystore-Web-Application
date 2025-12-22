import { createContext, useContext, useEffect, useState } from 'react';
import api from '../services/api';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within CartProvider');
    }
    return context;
};

export const CartProvider = ({ children }) => {
    const { isAuthenticated, user } = useAuth();
    const [cartItems, setCartItems] = useState([]);
    const [loading, setLoading] = useState(false);
    const [tierDiscount, setTierDiscount] = useState({ amount: 0, percentage: 0, tier: 'bronze' });

    // Fetch cart from API when user logs in
    useEffect(() => {
        if (isAuthenticated) {
            fetchCart();
            fetchTierDiscount();
        } else {
            // Load from localStorage for guest users
            const savedCart = localStorage.getItem('cart');
            if (savedCart) {
                setCartItems(JSON.parse(savedCart));
            }
            setTierDiscount({ amount: 0, percentage: 0, tier: 'bronze' });
        }
    }, [isAuthenticated]);

    // Save to localStorage for guest users
    useEffect(() => {
        if (!isAuthenticated) {
            localStorage.setItem('cart', JSON.stringify(cartItems));
        }
    }, [cartItems, isAuthenticated]);

    // Fetch cart from backend
    const fetchCart = async () => {
        if (!isAuthenticated) {
            console.log('Not authenticated, skipping cart fetch');
            return;
        }

        setLoading(true);
        try {
            console.log('Fetching cart from API...');
            const response = await api.get('/cart');
            console.log('Cart API response:', response.data);

            // Backend returns: { success: true, data: { items: [...], total: ..., item_count: ... } }
            let items = [];
            if (response.data.data && response.data.data.items) {
                items = response.data.data.items;
            } else if (response.data.data && Array.isArray(response.data.data.cart_items)) {
                items = response.data.data.cart_items;
            } else if (Array.isArray(response.data.items)) {
                items = response.data.items;
            } else if (Array.isArray(response.data.data)) {
                items = response.data.data;
            }

            console.log('Setting cart items:', items);
            setCartItems(Array.isArray(items) ? items : []);
        } catch (error) {
            console.error('Failed to fetch cart:', error);
            console.error('Error response:', error.response?.data);
            setCartItems([]);
        } finally {
            setLoading(false);
        }
    };

    // Add item to cart
    const addToCart = async (product, quantity = 1) => {
        try {
            console.log('addToCart called:', { isAuthenticated, product, quantity });

            if (isAuthenticated) {
                // Use API for authenticated users
                console.log('Adding to cart via API...');
                console.log('Product object:', JSON.stringify(product, null, 2));
                console.log('toy_id value:', product.toy_id);

                if (!product.toy_id) {
                    alert('Product ID is missing. Cannot add to cart.');
                    console.error('Product missing toy_id:', product);
                    return false;
                }

                console.log('Sending to API:', { toy_id: product.toy_id, quantity: quantity });

                const response = await api.post('/cart/add', {
                    toy_id: product.toy_id,
                    quantity: quantity
                });
                console.log('API response:', response.data);
                await fetchCart(); // Refresh cart from server
            } else {
                // Use localStorage for guest users
                console.log('Adding to cart via localStorage...');
                const existingItemIndex = cartItems.findIndex(item => item.toy_id === product.toy_id);

                if (existingItemIndex > -1) {
                    const updatedCart = [...cartItems];
                    const newQuantity = updatedCart[existingItemIndex].quantity + quantity;

                    if (newQuantity > product.stock) {
                        alert(`Sorry, only ${product.stock} items available in stock!`);
                        return false;
                    }

                    updatedCart[existingItemIndex].quantity = newQuantity;
                    setCartItems(updatedCart);
                } else {
                    const cartItem = {
                        cart_id: Date.now(),
                        toy_id: product.toy_id,
                        name: product.name,
                        price: product.price,
                        quantity: quantity,
                        stock: product.stock,
                        image_url: product.image_url || product.images?.[0],
                        category: product.category_name || product.category || 'Toys'
                    };
                    setCartItems([...cartItems, cartItem]);
                }
            }

            console.log('Item added successfully');
            return true;
        } catch (error) {
            console.error('Error adding to cart:', error);
            console.error('Error details:', JSON.stringify(error.response?.data, null, 2));
            console.error('Status:', error.response?.status);

            // Show user-friendly error message
            const errorMsg = error.response?.data?.message || error.message || 'Failed to add item to cart';
            alert(errorMsg);
            return false;
        }
    };

    // Update item quantity
    const updateQuantity = async (cartId, newQuantity) => {
        try {
            const item = cartItems.find(item => item.cart_id === cartId);

            if (newQuantity < 1 || newQuantity > item.stock) {
                return false;
            }

            if (isAuthenticated) {
                // Use API for authenticated users
                await api.put(`/cart/${cartId}`, { quantity: newQuantity });
                await fetchCart();
            } else {
                // Use localStorage for guest users
                setCartItems(prev =>
                    prev.map(item =>
                        item.cart_id === cartId ? { ...item, quantity: newQuantity } : item
                    )
                );
            }

            return true;
        } catch (error) {
            console.error('Error updating quantity:', error);
            alert(error.response?.data?.message || 'Failed to update quantity');
            return false;
        }
    };

    // Remove item from cart
    const removeFromCart = async (cartId) => {
        try {
            if (isAuthenticated) {
                // Use API for authenticated users
                await api.delete(`/cart/${cartId}`);
                await fetchCart();
            } else {
                // Use localStorage for guest users
                setCartItems(prev => prev.filter(item => item.cart_id !== cartId));
            }

            return true;
        } catch (error) {
            console.error('Error removing from cart:', error);
            alert(error.response?.data?.message || 'Failed to remove item');
            return false;
        }
    };

    // Clear entire cart
    const clearCart = async () => {
        try {
            if (isAuthenticated) {
                await api.delete('/cart/clear');
            }
            setCartItems([]);
            localStorage.removeItem('cart');
        } catch (error) {
            console.error('Error clearing cart:', error);
        }
    };

    // Fetch tier discount from loyalty program
    const fetchTierDiscount = async () => {
        if (!isAuthenticated) return;

        try {
            const response = await api.get('/loyalty/points');
            if (response.data.success) {
                const loyaltyData = response.data.data;
                setTierDiscount({
                    amount: 0, // Will be calculated based on cart total
                    percentage: loyaltyData.tier_discount || 0,
                    tier: loyaltyData.tier || 'bronze'
                });
            }
        } catch (error) {
            console.error('Error fetching tier discount:', error);
            setTierDiscount({ amount: 0, percentage: 0, tier: 'bronze' });
        }
    };

    // Get cart totals with tier discount
    const getCartTotals = () => {
        const subtotal = cartItems.reduce((sum, item) => {
            const price = item.toy?.price || item.price || 0;
            return sum + (price * item.quantity);
        }, 0);
        const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

        // Calculate tier discount amount
        const tierDiscountAmount = (tierDiscount.percentage / 100) * subtotal;

        return {
            subtotal,
            itemCount,
            items: cartItems.length,
            tierDiscount: tierDiscountAmount,
            tierPercentage: tierDiscount.percentage,
            tierName: tierDiscount.tier
        };
    };

    const value = {
        cartItems: Array.isArray(cartItems) ? cartItems : [],
        loading,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        fetchCart,
        fetchTierDiscount,
        getCartTotals,
        tierDiscount,
        cartCount: Array.isArray(cartItems) ? cartItems.reduce((sum, item) => sum + item.quantity, 0) : 0
    };

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
