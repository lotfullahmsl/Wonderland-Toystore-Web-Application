import { Mail, MapPin, Phone } from 'lucide-react';
import { useState } from 'react';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Thank you for contacting us! We will get back to you soon.');
        setFormData({ name: '', email: '', subject: '', message: '' });
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className="contact-page" style={{ fontFamily: 'Fredoka, sans-serif', minHeight: '100vh', background: '#FFF5F5' }}>
            {/* Hero Section */}
            <section style={{
                background: 'linear-gradient(135deg, #E53E3E 0%, #FF6B47 100%)',
                padding: '60px 20px',
                textAlign: 'center',
                color: 'white'
            }}>
                <h1 style={{ fontSize: '48px', fontWeight: 'bold', marginBottom: '15px' }}>
                    Get In Touch
                </h1>
                <p style={{ fontSize: '20px' }}>
                    We'd love to hear from you! Send us a message.
                </p>
            </section>

            {/* Contact Content */}
            <section style={{ padding: '80px 20px', maxWidth: '1200px', margin: '0 auto' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>
                    {/* Contact Info */}
                    <div>
                        <h2 style={{ fontSize: '32px', fontWeight: 'bold', color: '#E53E3E', marginBottom: '30px' }}>
                            Contact Information
                        </h2>

                        <div style={{ marginBottom: '30px' }}>
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '15px',
                                padding: '20px',
                                background: 'white',
                                borderRadius: '15px',
                                boxShadow: '0 5px 15px rgba(0,0,0,0.1)'
                            }}>
                                <div style={{
                                    width: '50px',
                                    height: '50px',
                                    background: 'linear-gradient(135deg, #E53E3E, #FF6B47)',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}>
                                    <Phone size={24} color="white" />
                                </div>
                                <div>
                                    <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#333', marginBottom: '5px' }}>Phone</h3>
                                    <p style={{ fontSize: '16px', color: '#666' }}>+1 (555) 123-4567</p>
                                </div>
                            </div>
                        </div>

                        <div style={{ marginBottom: '30px' }}>
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '15px',
                                padding: '20px',
                                background: 'white',
                                borderRadius: '15px',
                                boxShadow: '0 5px 15px rgba(0,0,0,0.1)'
                            }}>
                                <div style={{
                                    width: '50px',
                                    height: '50px',
                                    background: 'linear-gradient(135deg, #E53E3E, #FF6B47)',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}>
                                    <Mail size={24} color="white" />
                                </div>
                                <div>
                                    <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#333', marginBottom: '5px' }}>Email</h3>
                                    <p style={{ fontSize: '16px', color: '#666' }}>support@wonderland.com</p>
                                </div>
                            </div>
                        </div>

                        <div>
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '15px',
                                padding: '20px',
                                background: 'white',
                                borderRadius: '15px',
                                boxShadow: '0 5px 15px rgba(0,0,0,0.1)'
                            }}>
                                <div style={{
                                    width: '50px',
                                    height: '50px',
                                    background: 'linear-gradient(135deg, #E53E3E, #FF6B47)',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}>
                                    <MapPin size={24} color="white" />
                                </div>
                                <div>
                                    <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#333', marginBottom: '5px' }}>Address</h3>
                                    <p style={{ fontSize: '16px', color: '#666' }}>123 Toy Street, Wonderland City</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div style={{
                        background: 'white',
                        padding: '40px',
                        borderRadius: '25px',
                        boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
                    }}>
                        <h2 style={{ fontSize: '32px', fontWeight: 'bold', color: '#E53E3E', marginBottom: '30px' }}>
                            Send Us a Message
                        </h2>

                        <form onSubmit={handleSubmit}>
                            <div style={{ marginBottom: '20px' }}>
                                <label style={{ display: 'block', fontSize: '16px', fontWeight: '600', color: '#333', marginBottom: '8px' }}>
                                    Name
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    style={{
                                        width: '100%',
                                        padding: '12px 15px',
                                        fontSize: '16px',
                                        border: '2px solid #FFE5E5',
                                        borderRadius: '12px',
                                        outline: 'none',
                                        transition: 'border 0.3s'
                                    }}
                                    onFocus={(e) => e.target.style.borderColor = '#E53E3E'}
                                    onBlur={(e) => e.target.style.borderColor = '#FFE5E5'}
                                />
                            </div>

                            <div style={{ marginBottom: '20px' }}>
                                <label style={{ display: 'block', fontSize: '16px', fontWeight: '600', color: '#333', marginBottom: '8px' }}>
                                    Email
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    style={{
                                        width: '100%',
                                        padding: '12px 15px',
                                        fontSize: '16px',
                                        border: '2px solid #FFE5E5',
                                        borderRadius: '12px',
                                        outline: 'none',
                                        transition: 'border 0.3s'
                                    }}
                                    onFocus={(e) => e.target.style.borderColor = '#E53E3E'}
                                    onBlur={(e) => e.target.style.borderColor = '#FFE5E5'}
                                />
                            </div>

                            <div style={{ marginBottom: '20px' }}>
                                <label style={{ display: 'block', fontSize: '16px', fontWeight: '600', color: '#333', marginBottom: '8px' }}>
                                    Subject
                                </label>
                                <input
                                    type="text"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    required
                                    style={{
                                        width: '100%',
                                        padding: '12px 15px',
                                        fontSize: '16px',
                                        border: '2px solid #FFE5E5',
                                        borderRadius: '12px',
                                        outline: 'none',
                                        transition: 'border 0.3s'
                                    }}
                                    onFocus={(e) => e.target.style.borderColor = '#E53E3E'}
                                    onBlur={(e) => e.target.style.borderColor = '#FFE5E5'}
                                />
                            </div>

                            <div style={{ marginBottom: '25px' }}>
                                <label style={{ display: 'block', fontSize: '16px', fontWeight: '600', color: '#333', marginBottom: '8px' }}>
                                    Message
                                </label>
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    rows="5"
                                    style={{
                                        width: '100%',
                                        padding: '12px 15px',
                                        fontSize: '16px',
                                        border: '2px solid #FFE5E5',
                                        borderRadius: '12px',
                                        outline: 'none',
                                        transition: 'border 0.3s',
                                        resize: 'vertical'
                                    }}
                                    onFocus={(e) => e.target.style.borderColor = '#E53E3E'}
                                    onBlur={(e) => e.target.style.borderColor = '#FFE5E5'}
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
                                    transition: 'transform 0.2s, box-shadow 0.2s',
                                    boxShadow: '0 5px 15px rgba(229, 62, 62, 0.3)'
                                }}
                                onMouseEnter={(e) => {
                                    e.target.style.transform = 'translateY(-2px)';
                                    e.target.style.boxShadow = '0 8px 20px rgba(229, 62, 62, 0.4)';
                                }}
                                onMouseLeave={(e) => {
                                    e.target.style.transform = 'translateY(0)';
                                    e.target.style.boxShadow = '0 5px 15px rgba(229, 62, 62, 0.3)';
                                }}
                            >
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
