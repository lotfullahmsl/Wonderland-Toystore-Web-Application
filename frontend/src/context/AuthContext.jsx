import { createContext, useContext, useEffect, useState } from 'react';
import { authAPI } from '../services/api';

const AuthContext = createContext();

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    // Try to load user from localStorage immediately (synchronous)
    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem('user');
        return savedUser ? JSON.parse(savedUser) : null;
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        checkAuth();
    }, []);

    const checkAuth = async () => {
        const token = localStorage.getItem('token');
        if (token) {
            try {
                const response = await authAPI.getMe();
                console.log('CheckAuth response:', response.data);
                // Backend returns: { success: true, data: { user_id, name, email, role, ... } }
                const userData = response.data.data;
                setUser(userData);
                // Save user to localStorage for instant load next time
                localStorage.setItem('user', JSON.stringify(userData));
            } catch (error) {
                console.error('CheckAuth error:', error);
                localStorage.removeItem('token');
                localStorage.removeItem('user');
                setUser(null);
            }
        }
        setLoading(false);
    };

    const login = async (credentials) => {
        const response = await authAPI.login(credentials);
        console.log('Login response:', response.data);
        // Backend returns: { success: true, data: { user: {...}, access_token: "..." } }
        const token = response.data.data.access_token;
        const userData = response.data.data.user;
        console.log('Token:', token);
        console.log('User data:', userData);
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(userData));
        setUser(userData);
        return userData; // Return user data for role-based redirect
    };

    const register = async (data) => {
        const response = await authAPI.register(data);
        // Backend returns: { success: true, data: { user_id, name, email, role, ... } }
        // Register doesn't return token, so auto-login after registration
        const userData = await login({ email: data.email, password: data.password });
        return userData; // Return user data for role-based redirect
    };

    const logout = () => {
        // Logout is client-side only - just clear token and user data
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
    };

    const value = {
        user,
        loading,
        login,
        register,
        logout,
        isAuthenticated: !!user,
        isAdmin: user?.role === 'admin',
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
