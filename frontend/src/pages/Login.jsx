import { Eye, EyeOff, Gift } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();
    const { login, register } = useAuth();

    // Get the page user was trying to access before login
    const from = location.state?.from?.pathname || '/dashboard';

    const [loginData, setLoginData] = useState({ email: '', password: '', rememberMe: false });
    const [registerData, setRegisterData] = useState({ name: '', email: '', password: '', confirmPassword: '', agreeToTerms: false });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLoginSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const userData = await login(loginData);
            setSuccess('Login successful! Redirecting...');

            // Redirect based on user role
            const redirectPath = userData?.role === 'admin' ? '/admin' : (from === '/dashboard' ? '/dashboard' : from);
            setTimeout(() => navigate(redirectPath, { replace: true }), 1500);
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
        } finally {
            setLoading(false);
        }
    };

    const handleRegisterSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        if (registerData.password !== registerData.confirmPassword) {
            setError('Passwords do not match!');
            setLoading(false);
            return;
        }
        if (registerData.password.length < 8) {
            setError('Password must be at least 8 characters long!');
            setLoading(false);
            return;
        }
        if (!registerData.agreeToTerms) {
            setError('Please agree to the Terms & Conditions');
            setLoading(false);
            return;
        }
        try {
            // Prepare data for backend (only send required fields)
            const registrationData = {
                name: registerData.name,
                email: registerData.email,
                password: registerData.password
                // role is automatically set to 'customer' on backend
                // address is optional and can be added later
            };

            const userData = await register(registrationData);
            setSuccess('Registration successful! Redirecting...');

            // Redirect based on user role (though registration always creates customers)
            const redirectPath = userData?.role === 'admin' ? '/admin' : (from === '/dashboard' ? '/dashboard' : from);
            setTimeout(() => navigate(redirectPath, { replace: true }), 1500);
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const getPasswordStrength = (password) => {
        if (password.length === 0) return { strength: 0, label: '', color: '' };
        if (password.length < 6) return { strength: 33, label: 'Weak', color: '#E53E3E' };
        if (password.length < 10) return { strength: 66, label: 'Medium', color: '#DD6B20' };
        return { strength: 100, label: 'Strong', color: '#48BB78' };
    };

    const passwordStrength = getPasswordStrength(registerData.password);

    return (
        <div style={{
            fontFamily: 'Fredoka, sans-serif',
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #FFE5E5 0%, #FFD1D1 50%, #FFC1C1 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
            position: 'relative',
            overflow: 'hidden'
        }}>

            {/* 3D Floating Objects */}
            <div style={{ position: 'absolute', top: '5%', left: '5%', width: '120px', height: '120px', background: 'linear-gradient(135deg, #E53E3E, #FF6B47)', borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%', opacity: 0.15, animation: 'float 8s ease-in-out infinite', transform: 'rotate(45deg)' }} />
            <div style={{ position: 'absolute', top: '15%', right: '10%', width: '80px', height: '80px', background: 'linear-gradient(135deg, #FFD93D, #FFC107)', borderRadius: '50%', opacity: 0.2, animation: 'float 6s ease-in-out infinite 1s' }} />
            <div style={{ position: 'absolute', bottom: '10%', left: '15%', width: '100px', height: '100px', background: 'linear-gradient(135deg, #FF6B47, #E53E3E)', borderRadius: '20px', opacity: 0.15, animation: 'float 7s ease-in-out infinite 2s', transform: 'rotate(-15deg)' }} />
            <div style={{ position: 'absolute', bottom: '20%', right: '8%', width: '60px', height: '60px', background: 'rgba(255, 255, 255, 0.3)', borderRadius: '50%', opacity: 0.4, animation: 'float 5s ease-in-out infinite 1.5s' }} />

            <style>
                {`
                    @keyframes float {
                        0%, 100% { transform: translateY(0px) rotate(0deg); }
                        50% { transform: translateY(-30px) rotate(10deg); }
                    }
                    @keyframes slideIn {
                        from { opacity: 0; transform: translateX(30px); }
                        to { opacity: 1; transform: translateX(0); }
                    }
                `}
            </style>

            {/* Main Container */}
            <div style={{
                background: 'rgba(255, 255, 255, 0.25)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                borderRadius: '40px',
                border: '2px solid rgba(255, 255, 255, 0.4)',
                boxShadow: '0 30px 80px rgba(229, 62, 62, 0.2), inset 0 0 40px rgba(255, 255, 255, 0.1)',
                maxWidth: '1000px',
                width: '100%',
                overflow: 'hidden',
                position: 'relative'
            }}>
                <div style={{ display: 'flex', minHeight: '600px' }}>
                    {/* Left Side - Form */}
                    <div style={{ flex: 1, padding: '60px 50px', position: 'relative' }}>
                        <div style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            background: 'rgba(255, 255, 255, 0.5)',
                            backdropFilter: 'blur(10px)',
                            WebkitBackdropFilter: 'blur(10px)',
                            zIndex: 0
                        }} />

                        <div style={{ position: 'relative', zIndex: 1 }}>
                            <h1 style={{ fontSize: '42px', fontWeight: 'bold', color: '#2D3748', marginBottom: '10px' }}>
                                {isLogin ? 'Log in' : 'Sign Up'}
                            </h1>
                            <p style={{ fontSize: '16px', color: '#666', marginBottom: '30px' }}>
                                {isLogin ? 'Welcome back to Wonderland!' : 'Join the Wonderland family today'}
                            </p>

                            {error && (
                                <div style={{ background: 'rgba(229, 62, 62, 0.1)', border: '2px solid #E53E3E', color: '#C53030', padding: '12px 16px', borderRadius: '15px', marginBottom: '20px', fontSize: '14px', fontWeight: '600' }}>
                                    {error}
                                </div>
                            )}

                            {success && (
                                <div style={{ background: 'rgba(72, 187, 120, 0.1)', border: '2px solid #48BB78', color: '#2E7D32', padding: '12px 16px', borderRadius: '15px', marginBottom: '20px', fontSize: '14px', fontWeight: '600' }}>
                                    {success}
                                </div>
                            )}

                            {isLogin ? (
                                <form onSubmit={handleLoginSubmit}>
                                    <div style={{ marginBottom: '20px' }}>
                                        <input
                                            type="email"
                                            value={loginData.email}
                                            onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                                            required
                                            placeholder="Email Address"
                                            style={{ width: '100%', padding: '16px 20px', fontSize: '16px', border: 'none', borderRadius: '50px', outline: 'none', background: 'rgba(255, 255, 255, 0.8)', fontFamily: 'Fredoka, sans-serif', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}
                                        />
                                    </div>
                                    <div style={{ marginBottom: '20px', position: 'relative' }}>
                                        <input
                                            type={showPassword ? 'text' : 'password'}
                                            value={loginData.password}
                                            onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                                            required
                                            placeholder="Password"
                                            style={{ width: '100%', padding: '16px 50px 16px 20px', fontSize: '16px', border: 'none', borderRadius: '50px', outline: 'none', background: 'rgba(255, 255, 255, 0.8)', fontFamily: 'Fredoka, sans-serif', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}
                                        />
                                        <button type="button" onClick={() => setShowPassword(!showPassword)} style={{ position: 'absolute', right: '20px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer' }}>
                                            {showPassword ? <EyeOff size={20} color="#999" /> : <Eye size={20} color="#999" />}
                                        </button>
                                    </div>

                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
                                        <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: '#666', cursor: 'pointer' }}>
                                            <input type="checkbox" checked={loginData.rememberMe} onChange={(e) => setLoginData({ ...loginData, rememberMe: e.target.checked })} style={{ width: '18px', height: '18px', cursor: 'pointer' }} />
                                            Remember me
                                        </label>
                                        <Link to="/forgot-password" style={{ fontSize: '14px', color: '#E53E3E', textDecoration: 'none', fontWeight: '600' }}>
                                            Forgot Password?
                                        </Link>
                                    </div>
                                    <button type="submit" disabled={loading} style={{ width: '100%', padding: '18px', fontSize: '18px', fontWeight: 'bold', color: 'white', background: loading ? '#ccc' : 'linear-gradient(135deg, #2D3748, #1A202C)', border: 'none', borderRadius: '50px', cursor: loading ? 'not-allowed' : 'pointer', transition: 'all 0.3s', boxShadow: '0 8px 20px rgba(45, 55, 72, 0.3)', marginBottom: '20px' }}>
                                        {loading ? 'Logging in...' : 'Log in'}
                                    </button>
                                </form>
                            ) : (
                                <form onSubmit={handleRegisterSubmit}>
                                    <div style={{ marginBottom: '18px' }}>
                                        <input type="text" value={registerData.name} onChange={(e) => setRegisterData({ ...registerData, name: e.target.value })} required placeholder="Full Name" style={{ width: '100%', padding: '16px 20px', fontSize: '16px', border: 'none', borderRadius: '50px', outline: 'none', background: 'rgba(255, 255, 255, 0.8)', fontFamily: 'Fredoka, sans-serif', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }} />
                                    </div>
                                    <div style={{ marginBottom: '18px' }}>
                                        <input type="email" value={registerData.email} onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })} required placeholder="Email Address" style={{ width: '100%', padding: '16px 20px', fontSize: '16px', border: 'none', borderRadius: '50px', outline: 'none', background: 'rgba(255, 255, 255, 0.8)', fontFamily: 'Fredoka, sans-serif', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }} />
                                    </div>
                                    <div style={{ marginBottom: '18px', position: 'relative' }}>
                                        <input type={showPassword ? 'text' : 'password'} value={registerData.password} onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })} required minLength="8" placeholder="Password" style={{ width: '100%', padding: '16px 50px 16px 20px', fontSize: '16px', border: 'none', borderRadius: '50px', outline: 'none', background: 'rgba(255, 255, 255, 0.8)', fontFamily: 'Fredoka, sans-serif', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }} />
                                        <button type="button" onClick={() => setShowPassword(!showPassword)} style={{ position: 'absolute', right: '20px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer' }}>
                                            {showPassword ? <EyeOff size={20} color="#999" /> : <Eye size={20} color="#999" />}
                                        </button>
                                        {registerData.password && (
                                            <div style={{ marginTop: '8px' }}>
                                                <div style={{ height: '4px', background: '#E5E7EB', borderRadius: '10px', overflow: 'hidden' }}>
                                                    <div style={{ height: '100%', width: `${passwordStrength.strength}%`, background: passwordStrength.color, transition: 'all 0.3s' }} />
                                                </div>
                                                <p style={{ fontSize: '11px', color: passwordStrength.color, marginTop: '4px', fontWeight: '600' }}>{passwordStrength.label}</p>
                                            </div>
                                        )}
                                    </div>

                                    <div style={{ marginBottom: '18px', position: 'relative' }}>
                                        <input type={showConfirmPassword ? 'text' : 'password'} value={registerData.confirmPassword} onChange={(e) => setRegisterData({ ...registerData, confirmPassword: e.target.value })} required placeholder="Confirm Password" style={{ width: '100%', padding: '16px 50px 16px 20px', fontSize: '16px', border: 'none', borderRadius: '50px', outline: 'none', background: 'rgba(255, 255, 255, 0.8)', fontFamily: 'Fredoka, sans-serif', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }} />
                                        <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} style={{ position: 'absolute', right: '20px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer' }}>
                                            {showConfirmPassword ? <EyeOff size={20} color="#999" /> : <Eye size={20} color="#999" />}
                                        </button>
                                    </div>
                                    <div style={{ marginBottom: '20px' }}>
                                        <label style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '13px', color: '#666', cursor: 'pointer' }}>
                                            <input type="checkbox" checked={registerData.agreeToTerms} onChange={(e) => setRegisterData({ ...registerData, agreeToTerms: e.target.checked })} required style={{ marginTop: '2px', width: '18px', height: '18px', cursor: 'pointer' }} />
                                            <span>I agree to the <Link to="/terms" style={{ color: '#E53E3E', textDecoration: 'underline' }}>Terms & Conditions</Link></span>
                                        </label>
                                    </div>
                                    <button type="submit" disabled={loading} style={{ width: '100%', padding: '18px', fontSize: '18px', fontWeight: 'bold', color: 'white', background: loading ? '#ccc' : 'linear-gradient(135deg, #2D3748, #1A202C)', border: 'none', borderRadius: '50px', cursor: loading ? 'not-allowed' : 'pointer', transition: 'all 0.3s', boxShadow: '0 8px 20px rgba(45, 55, 72, 0.3)', marginBottom: '20px' }}>
                                        {loading ? 'Creating Account...' : 'Sign Up'}
                                    </button>
                                </form>
                            )}

                            <div style={{ textAlign: 'center', marginTop: '20px' }}>
                                <p style={{ fontSize: '14px', color: '#666' }}>
                                    {isLogin ? "Don't have an account? " : "Already have an account? "}
                                    <button onClick={() => { setIsLogin(!isLogin); setError(''); setSuccess(''); }} style={{ background: 'none', border: 'none', color: '#E53E3E', fontWeight: 'bold', cursor: 'pointer', fontSize: '14px', textDecoration: 'underline' }}>
                                        {isLogin ? 'Sign Up' : 'Log in'}
                                    </button>
                                </p>
                            </div>

                            <div style={{ textAlign: 'center', margin: '25px 0', color: '#999', fontSize: '14px' }}>Or</div>

                            <button style={{ width: '100%', padding: '14px', fontSize: '16px', fontWeight: '600', color: '#2D3748', background: 'rgba(255, 255, 255, 0.9)', border: '2px solid rgba(255, 255, 255, 0.5)', borderRadius: '50px', cursor: 'pointer', transition: 'all 0.3s', marginBottom: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                                <svg width="20" height="20" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" /><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" /><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" /><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" /></svg>
                                Sign {isLogin ? 'in' : 'up'} with Google
                            </button>

                            <button style={{ width: '100%', padding: '14px', fontSize: '16px', fontWeight: '600', color: '#2D3748', background: 'rgba(255, 255, 255, 0.9)', border: '2px solid rgba(255, 255, 255, 0.5)', borderRadius: '50px', cursor: 'pointer', transition: 'all 0.3s', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="#1877F2"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
                                Sign {isLogin ? 'in' : 'up'} with Facebook
                            </button>
                        </div>
                    </div>

                    {/* Right Side - Branding */}
                    <div style={{
                        flex: 1,
                        background: 'linear-gradient(135deg, #E53E3E 0%, #FF6B47 100%)',
                        padding: '60px 50px',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        alignItems: 'center',
                        color: 'white',
                        position: 'relative',
                        overflow: 'hidden'
                    }}>
                        {/* Decorative circles */}
                        <div style={{ position: 'absolute', top: '-50px', right: '-50px', width: '200px', height: '200px', background: 'rgba(255, 255, 255, 0.1)', borderRadius: '50%' }} />
                        <div style={{ position: 'absolute', bottom: '-80px', left: '-80px', width: '250px', height: '250px', background: 'rgba(255, 255, 255, 0.1)', borderRadius: '50%' }} />

                        <div style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
                            <div style={{
                                width: '120px',
                                height: '120px',
                                background: 'rgba(255, 255, 255, 0.2)',
                                backdropFilter: 'blur(10px)',
                                borderRadius: '30px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                margin: '0 auto 30px',
                                border: '3px solid rgba(255, 255, 255, 0.3)',
                                boxShadow: '0 10px 40px rgba(0,0,0,0.2)'
                            }}>
                                <Gift size={60} color="white" />
                            </div>

                            <h2 style={{ fontSize: '48px', fontWeight: 'bold', marginBottom: '20px', textShadow: '2px 2px 4px rgba(0,0,0,0.2)' }}>
                                Wonderland
                            </h2>
                            <p style={{ fontSize: '20px', marginBottom: '40px', lineHeight: '1.6', opacity: 0.95 }}>
                                Where Tiny Joys Begin!
                            </p>

                            <div style={{ background: 'rgba(255, 255, 255, 0.15)', backdropFilter: 'blur(10px)', borderRadius: '20px', padding: '30px', border: '2px solid rgba(255, 255, 255, 0.2)' }}>
                                <div style={{ marginBottom: '20px' }}>
                                    <div style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '5px' }}>10K+</div>
                                    <div style={{ fontSize: '14px', opacity: 0.9 }}>Happy Customers</div>
                                </div>
                                <div style={{ marginBottom: '20px' }}>
                                    <div style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '5px' }}>500+</div>
                                    <div style={{ fontSize: '14px', opacity: 0.9 }}>Premium Products</div>
                                </div>
                                <div>
                                    <div style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '5px' }}>4.9★</div>
                                    <div style={{ fontSize: '14px', opacity: 0.9 }}>Customer Rating</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
