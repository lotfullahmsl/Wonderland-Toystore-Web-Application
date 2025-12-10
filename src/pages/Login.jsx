import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Eye, EyeOff, Mail, Lock, CheckSquare, ArrowLeft } from 'lucide-react';
import './Login.css';

const USER_EMAIL = 'user@example.com';
const USER_PASSWORD = 'password123';
const ADMIN_EMAIL = 'admin@toyland.com';
const ADMIN_PASSWORD = 'admin123';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const validate = () => {
    const newErrors = {};
    if (!email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = 'Email is invalid';
    if (!password) newErrors.password = 'Password is required';
    else if (password.length < 6) newErrors.password = 'Password must be at least 6 characters';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setIsLoading(true);
      // Check for admin credentials
      if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
        // Admin login
        if (rememberMe) localStorage.setItem('rememberMe', email);
        localStorage.setItem('adminToken', 'mock-admin-token'); // Fixed: Use 'adminToken' to match Admin.jsx guard
        localStorage.setItem('role', 'admin'); // Set role for dashboard checks
        setTimeout(() => {
          setIsLoading(false);
          navigate('/admin');
        }, 1000);
      } else if (email === USER_EMAIL && password === USER_PASSWORD) {
        // User login
        if (rememberMe) localStorage.setItem('rememberMe', email);
        localStorage.setItem('token', 'mock-user-token'); // User-specific token
        localStorage.setItem('role', 'user'); // Set role
        setTimeout(() => {
          setIsLoading(false);
          navigate('/dashboard');
        }, 1000);
      } else {
        setErrors({ general: 'Invalid credentials. User: user@example.com / password123 | Admin: admin@toyland.com / admin123' });
      }
    }
  };

  const handleBackToDashboard = () => {
    navigate('/dashboard');
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-header">
          <h1>Toyland</h1>
          <p>Welcome back! Please sign in to your account and unlock the fun.</p>
          {errors.general && <span className="error-message general">{errors.general}</span>}
        </div>
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <div className="input-wrapper">
              <Mail size={20} />
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className={errors.email ? 'error' : ''}
              />
            </div>
            {errors.email && <span className="error-message">{errors.email}</span>}
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <div className="input-wrapper">
              <Lock size={20} />
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className={errors.password ? 'error' : ''}
              />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="toggle-password">
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            {errors.password && <span className="error-message">{errors.password}</span>}
          </div>
          <div className="form-options">
            <label className="remember-me">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              <CheckSquare size={18} />
              <span>Remember Me</span>
            </label>
            <Link to="/forgot-password" className="forgot-password">Forgot Password?</Link>
          </div>
          <button type="submit" disabled={isLoading} className="submit-button">
            {isLoading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
        <div className="switch-form">
          <p>Don't have an account? <Link to="/register">Create one now</Link></p>
        </div>
        <button onClick={handleBackToDashboard} className="back-button">
          <ArrowLeft size={18} /> Back to Dashboard
        </button>
      </div>
    </div>
  );
};

export default Login;