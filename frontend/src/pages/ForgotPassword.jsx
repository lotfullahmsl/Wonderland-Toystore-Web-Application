import { Mail } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { authAPI } from '../services/api';

const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            await authAPI.forgotPassword(email);
            setSubmitted(true);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to send reset email. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            fontFamily: 'Fredoka, sans-serif',
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #FFF5F5 0%, #FFE5E5 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px'
        }}>
            <div style={{
                background: 'white',
                padding: '50px',
                borderRadius: '30px',
                boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
                maxWidth: '500px',
                width: '100%'
            }}>
                <div style={{ textAlign: 'center', marginBottom: '30px' }}>
                    <div style={{
                        width: '80px',
                        height: '80px',
                        background: 'linear-gradient(135deg, #E53E3E, #FF6B47)',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 20px'
                    }}>
                        <Mail size={40} color="white" />
                    </div>
                    <h1 style={{ fontSize: '32px', fontWeight: 'bold', color: '#E53E3E', marginBottom: '10px' }}>
                        Forgot Password?
                    </h1>
                    <p style={{ fontSize: '16px', color: '#666' }}>
                        {submitted
                            ? "Check your email for reset instructions"
                            : "Enter your email to receive a password reset link"}
                    </p>
                </div>

                {!submitted ? (
                    <form onSubmit={handleSubmit}>
                        {error && (
                            <div style={{ background: 'rgba(229, 62, 62, 0.1)', border: '2px solid #E53E3E', color: '#C53030', padding: '12px 16px', borderRadius: '15px', marginBottom: '20px', fontSize: '14px', fontWeight: '600' }}>
                                {error}
                            </div>
                        )}

                        <div style={{ marginBottom: '25px' }}>
                            <label style={{ display: 'block', fontSize: '16px', fontWeight: '600', color: '#333', marginBottom: '10px' }}>
                                Email Address
                            </label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                placeholder="your@email.com"
                                style={{
                                    width: '100%',
                                    padding: '15px',
                                    fontSize: '16px',
                                    border: '2px solid #FFE5E5',
                                    borderRadius: '15px',
                                    outline: 'none',
                                    transition: 'border 0.3s'
                                }}
                                onFocus={(e) => e.target.style.borderColor = '#E53E3E'}
                                onBlur={(e) => e.target.style.borderColor = '#FFE5E5'}
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            style={{
                                width: '100%',
                                padding: '15px',
                                fontSize: '18px',
                                fontWeight: 'bold',
                                color: 'white',
                                background: loading ? '#ccc' : 'linear-gradient(135deg, #E53E3E, #FF6B47)',
                                border: 'none',
                                borderRadius: '15px',
                                cursor: loading ? 'not-allowed' : 'pointer',
                                transition: 'transform 0.2s, box-shadow 0.2s',
                                boxShadow: '0 5px 15px rgba(229, 62, 62, 0.3)',
                                marginBottom: '20px'
                            }}
                            onMouseEnter={(e) => {
                                if (!loading) {
                                    e.target.style.transform = 'translateY(-2px)';
                                    e.target.style.boxShadow = '0 8px 20px rgba(229, 62, 62, 0.4)';
                                }
                            }}
                            onMouseLeave={(e) => {
                                e.target.style.transform = 'translateY(0)';
                                e.target.style.boxShadow = '0 5px 15px rgba(229, 62, 62, 0.3)';
                            }}
                        >
                            {loading ? 'Sending...' : 'Send Reset Link'}
                        </button>
                    </form>
                ) : (
                    <div style={{
                        background: '#E8F5E9',
                        padding: '20px',
                        borderRadius: '15px',
                        marginBottom: '20px',
                        textAlign: 'center'
                    }}>
                        <p style={{ fontSize: '16px', color: '#2E7D32', marginBottom: '10px' }}>
                            ✓ Reset link sent successfully!
                        </p>
                        <p style={{ fontSize: '14px', color: '#666' }}>
                            Check your inbox at <strong>{email}</strong>
                        </p>
                    </div>
                )}

                <div style={{ textAlign: 'center' }}>
                    <Link
                        to="/login"
                        style={{
                            fontSize: '16px',
                            color: '#E53E3E',
                            textDecoration: 'none',
                            fontWeight: '600'
                        }}
                    >
                        ← Back to Login
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ForgotPassword;
