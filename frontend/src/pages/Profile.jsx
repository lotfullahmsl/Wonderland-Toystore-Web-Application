import { Lock, Mail, MapPin, User } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { authAPI } from '../services/api';

const Profile = () => {
    const { user } = useAuth();
    const [activeTab, setActiveTab] = useState('profile');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const [profileData, setProfileData] = useState({
        name: '',
        email: '',
        address: ''
    });

    const [passwordData, setPasswordData] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    });

    // Load user data on mount
    useEffect(() => {
        if (user) {
            setProfileData({
                name: user.name || '',
                email: user.email || '',
                address: user.address || ''
            });
        }
    }, [user]);

    const handleProfileChange = (e) => {
        setProfileData({ ...profileData, [e.target.name]: e.target.value });
    };

    const handlePasswordChange = (e) => {
        setPasswordData({ ...passwordData, [e.target.name]: e.target.value });
    };

    const handleProfileSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        setLoading(true);

        try {
            await authAPI.updateProfile({
                name: profileData.name,
                address: profileData.address
            });
            setSuccess('Profile updated successfully!');

            // Update user in localStorage
            const updatedUser = { ...user, name: profileData.name, address: profileData.address };
            localStorage.setItem('user', JSON.stringify(updatedUser));
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to update profile');
        } finally {
            setLoading(false);
        }
    };

    const handlePasswordSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        if (passwordData.newPassword !== passwordData.confirmPassword) {
            setError('Passwords do not match!');
            return;
        }

        if (passwordData.newPassword.length < 8) {
            setError('New password must be at least 8 characters long!');
            return;
        }

        setLoading(true);

        try {
            await authAPI.changePassword({
                old_password: passwordData.currentPassword,
                new_password: passwordData.newPassword
            });
            setSuccess('Password changed successfully!');
            setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to change password');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ fontFamily: 'Fredoka, sans-serif', minHeight: '100vh', background: '#FFF5F5', padding: '40px 20px' }}>
            <div style={{ maxWidth: '900px', margin: '0 auto' }}>
                <h1 style={{ fontSize: '36px', fontWeight: 'bold', color: '#E53E3E', marginBottom: '30px', textAlign: 'center' }}>
                    My Account
                </h1>

                {/* Tabs */}
                <div style={{ display: 'flex', gap: '10px', marginBottom: '30px', justifyContent: 'center' }}>
                    <button
                        onClick={() => setActiveTab('profile')}
                        style={{
                            padding: '12px 30px',
                            fontSize: '16px',
                            fontWeight: 'bold',
                            background: activeTab === 'profile' ? 'linear-gradient(135deg, #E53E3E, #FF6B47)' : 'white',
                            color: activeTab === 'profile' ? 'white' : '#E53E3E',
                            border: activeTab === 'profile' ? 'none' : '2px solid #E53E3E',
                            borderRadius: '15px',
                            cursor: 'pointer',
                            transition: 'all 0.3s'
                        }}
                    >
                        Profile Info
                    </button>
                    <button
                        onClick={() => setActiveTab('password')}
                        style={{
                            padding: '12px 30px',
                            fontSize: '16px',
                            fontWeight: 'bold',
                            background: activeTab === 'password' ? 'linear-gradient(135deg, #E53E3E, #FF6B47)' : 'white',
                            color: activeTab === 'password' ? 'white' : '#E53E3E',
                            border: activeTab === 'password' ? 'none' : '2px solid #E53E3E',
                            borderRadius: '15px',
                            cursor: 'pointer',
                            transition: 'all 0.3s'
                        }}
                    >
                        Change Password
                    </button>
                </div>

                {/* Profile Tab */}
                {activeTab === 'profile' && (
                    <div style={{
                        background: 'white',
                        padding: '40px',
                        borderRadius: '25px',
                        boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
                    }}>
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
                        <form onSubmit={handleProfileSubmit}>
                            <div style={{ marginBottom: '25px' }}>
                                <label style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '16px', fontWeight: '600', color: '#333', marginBottom: '10px' }}>
                                    <User size={20} color="#E53E3E" />
                                    Full Name
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    value={profileData.name}
                                    onChange={handleProfileChange}
                                    style={{
                                        width: '100%',
                                        padding: '12px 15px',
                                        fontSize: '16px',
                                        border: '2px solid #FFE5E5',
                                        borderRadius: '12px',
                                        outline: 'none'
                                    }}
                                />
                            </div>

                            <div style={{ marginBottom: '25px' }}>
                                <label style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '16px', fontWeight: '600', color: '#333', marginBottom: '10px' }}>
                                    <Mail size={20} color="#E53E3E" />
                                    Email
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    value={profileData.email}
                                    onChange={handleProfileChange}
                                    style={{
                                        width: '100%',
                                        padding: '12px 15px',
                                        fontSize: '16px',
                                        border: '2px solid #FFE5E5',
                                        borderRadius: '12px',
                                        outline: 'none'
                                    }}
                                />
                            </div>

                            <div style={{ marginBottom: '25px' }}>
                                <label style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '16px', fontWeight: '600', color: '#333', marginBottom: '10px' }}>
                                    <MapPin size={20} color="#E53E3E" />
                                    Address
                                </label>
                                <textarea
                                    name="address"
                                    value={profileData.address}
                                    onChange={handleProfileChange}
                                    rows="3"
                                    style={{
                                        width: '100%',
                                        padding: '12px 15px',
                                        fontSize: '16px',
                                        border: '2px solid #FFE5E5',
                                        borderRadius: '12px',
                                        outline: 'none',
                                        resize: 'vertical'
                                    }}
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
                                    boxShadow: '0 5px 15px rgba(229, 62, 62, 0.3)'
                                }}
                            >
                                {loading ? 'Saving...' : 'Save Changes'}
                            </button>
                        </form>
                    </div>
                )}

                {/* Password Tab */}
                {activeTab === 'password' && (
                    <div style={{
                        background: 'white',
                        padding: '40px',
                        borderRadius: '25px',
                        boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
                    }}>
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
                        <form onSubmit={handlePasswordSubmit}>
                            <div style={{ marginBottom: '25px' }}>
                                <label style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '16px', fontWeight: '600', color: '#333', marginBottom: '10px' }}>
                                    <Lock size={20} color="#E53E3E" />
                                    Current Password
                                </label>
                                <input
                                    type="password"
                                    name="currentPassword"
                                    value={passwordData.currentPassword}
                                    onChange={handlePasswordChange}
                                    required
                                    style={{
                                        width: '100%',
                                        padding: '12px 15px',
                                        fontSize: '16px',
                                        border: '2px solid #FFE5E5',
                                        borderRadius: '12px',
                                        outline: 'none'
                                    }}
                                />
                            </div>

                            <div style={{ marginBottom: '25px' }}>
                                <label style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '16px', fontWeight: '600', color: '#333', marginBottom: '10px' }}>
                                    <Lock size={20} color="#E53E3E" />
                                    New Password
                                </label>
                                <input
                                    type="password"
                                    name="newPassword"
                                    value={passwordData.newPassword}
                                    onChange={handlePasswordChange}
                                    required
                                    minLength="8"
                                    style={{
                                        width: '100%',
                                        padding: '12px 15px',
                                        fontSize: '16px',
                                        border: '2px solid #FFE5E5',
                                        borderRadius: '12px',
                                        outline: 'none'
                                    }}
                                />
                            </div>

                            <div style={{ marginBottom: '25px' }}>
                                <label style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '16px', fontWeight: '600', color: '#333', marginBottom: '10px' }}>
                                    <Lock size={20} color="#E53E3E" />
                                    Confirm New Password
                                </label>
                                <input
                                    type="password"
                                    name="confirmPassword"
                                    value={passwordData.confirmPassword}
                                    onChange={handlePasswordChange}
                                    required
                                    minLength="8"
                                    style={{
                                        width: '100%',
                                        padding: '12px 15px',
                                        fontSize: '16px',
                                        border: '2px solid #FFE5E5',
                                        borderRadius: '12px',
                                        outline: 'none'
                                    }}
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
                                    boxShadow: '0 5px 15px rgba(229, 62, 62, 0.3)'
                                }}
                            >
                                {loading ? 'Changing...' : 'Change Password'}
                            </button>
                        </form>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Profile;
