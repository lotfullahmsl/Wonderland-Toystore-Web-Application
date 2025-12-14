import { createContext, useContext, useEffect, useState } from 'react';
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
    const { isAuthenticated } = useAuth();
    const [cartItems, setCartItems] = useState([]);
    const [loading, setLoading] = useState(false);

    // Load cart from localStorage on mount
    useEffect(() => {
        const savedCart = localStorage.getItem('cart');
        if (savedCart) {
            setCartItems(JSON.parse(savedCart));
        }
    }, []);

    // Save cart to localStorage whenever it changes
    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cartItems));
    }, [cartItems]);

    // Add item to cart
    const addToCart = async (product, quantity = 1) => {
        try {
            // Check if item already exists in cart
            const existingItemIndex = cartItems.findIndex(item => item.toy_id === product.toy_id);

            if (existingItemIndex > -1) {
                // Update quantity if item exists
                const updatedCart = [...cartItems];
                const newQuantity = updatedCart[existingItemIndex].quantity + quantity;

                // Check stock
                if (newQuantity > product.stock) {
                    alert(`Sorry, only ${product.stock} items available in stock!`);
                    return false;
                }

                updatedCart[existingItemIndex].quantity = newQuantity;
                setCartItems(updatedCart);
            } else {
                // Add new item
                const cartItem = {
                    cart_id: Date.now(), // Temporary ID for mock data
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

            // Uncomment to use real API
            // if (isAuthenticated) {
            //     await cartAPI.addItem({ toy_id: product.toy_id, quantity });
            // }

            return true;
        } catch (error) {
            console.error('Error adding to cart:', error);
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

            setCartItems(prev =>
                prev.map(item =>
                    item.cart_id === cartId ? { ...item, quantity: newQuantity } : item
                )
            );

            // Uncomment to use real API
            // if (isAuthenticated) {
            //     await cartAPI.updateItem(cartId, { quantity: newQuantity });
            // }

            return true;
        } catch (error) {
            console.error('Error updating quantity:', error);
            return false;
        }
    };

    // Remove item from cart
    const removeFromCart = async (cartId) => {
        try {
            setCartItems(prev => prev.filter(item => item.cart_id !== cartId));

            // Uncomment to use real API
            // if (isAuthenticated) {
            //     await cartAPI.removeItem(cartId);
            // }

            return true;
        } catch (error) {
            console.error('Error removing from cart:', error);
            return false;
        }
    };

    // Clear entire cart
    const clearCart = () => {
        setCartItems([]);
        localStorage.removeItem('cart');
    };

    // Get cart totals
    const getCartTotals = () => {
        const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

        return {
            subtotal,
            itemCount,
            items: cartItems.length
        };
    };

    const value = {
        cartItems,
        loading,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        getCartTotals,
        cartCount: cartItems.reduce((sum, item) => sum + item.quantity, 0)
    };

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
