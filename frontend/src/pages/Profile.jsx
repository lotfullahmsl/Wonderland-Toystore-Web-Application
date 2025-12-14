import { Lock, Mail, MapPin, User } from 'lucide-react';
import { useState } from 'react';

const Profile = () => {
    const [activeTab, setActiveTab] = useState('profile');
    const [profileData, setProfileData] = useState({
        name: 'John Doe',
        email: 'john@example.com',
        address: '123 Main Street, City, Country',
        phone: '+1 234 567 8900'
    });

    const [passwordData, setPasswordData] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    });

    const handleProfileChange = (e) => {
        setProfileData({ ...profileData, [e.target.name]: e.target.value });
    };

    const handlePasswordChange = (e) => {
        setPasswordData({ ...passwordData, [e.target.name]: e.target.value });
    };

    const handleProfileSubmit = (e) => {
        e.preventDefault();
        alert('Profile updated successfully!');
    };

    const handlePasswordSubmit = (e) => {
        e.preventDefault();
        if (passwordData.newPassword !== passwordData.confirmPassword) {
            alert('Passwords do not match!');
            return;
        }
        alert('Password changed successfully!');
        setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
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
                                style={{
                                    width: '100%',
                                    padding: '15px',
                                    fontSize: '18px',
                                    fontWeight: 'bold',
                                    color: 'white',
                                    background: 'linear-gradient(135deg, #E53E3E, #FF6B47)',
                                    border: 'none',
                                    borderRadius: '15px',
                                    cursor: 'pointer',
                                    boxShadow: '0 5px 15px rgba(229, 62, 62, 0.3)'
                                }}
                            >
                                Save Changes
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
                                style={{
                                    width: '100%',
                                    padding: '15px',
                                    fontSize: '18px',
                                    fontWeight: 'bold',
                                    color: 'white',
                                    background: 'linear-gradient(135deg, #E53E3E, #FF6B47)',
                                    border: 'none',
                                    borderRadius: '15px',
                                    cursor: 'pointer',
                                    boxShadow: '0 5px 15px rgba(229, 62, 62, 0.3)'
                                }}
                            >
                                Change Password
                            </button>
                        </form>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Profile;
