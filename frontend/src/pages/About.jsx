import { Award, Heart, Shield, Truck } from 'lucide-react';

const About = () => {
    return (
        <div className="about-page" style={{ fontFamily: 'Fredoka, sans-serif' }}>
            {/* Hero Section */}
            <section style={{
                background: 'linear-gradient(135deg, #E53E3E 0%, #FF6B47 100%)',
                padding: '80px 20px',
                textAlign: 'center',
                color: 'white'
            }}>
                <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                    <h1 style={{ fontSize: '48px', fontWeight: 'bold', marginBottom: '20px' }}>
                        About Wonderland
                    </h1>
                    <p style={{ fontSize: '20px', lineHeight: '1.6' }}>
                        Where every toy tells a story and every child's dream comes true!
                    </p>
                </div>
            </section>

            {/* Our Story */}
            <section style={{ padding: '80px 20px', maxWidth: '1200px', margin: '0 auto' }}>
                <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                    <h2 style={{ fontSize: '36px', fontWeight: 'bold', color: '#E53E3E', marginBottom: '20px' }}>
                        Our Story
                    </h2>
                    <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#555', maxWidth: '800px', margin: '0 auto' }}>
                        Founded with a passion for bringing joy to children, Wonderland has been serving families
                        with premium toys and baby care products. We believe in the power of play to inspire creativity,
                        learning, and happiness in every child's life.
                    </p>
                </div>

                {/* Values Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px', marginTop: '60px' }}>
                    <div style={{
                        background: 'white',
                        padding: '40px',
                        borderRadius: '25px',
                        boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                        textAlign: 'center',
                        transition: 'transform 0.3s'
                    }}>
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
                            <Heart size={40} color="white" />
                        </div>
                        <h3 style={{ fontSize: '24px', fontWeight: 'bold', color: '#E53E3E', marginBottom: '15px' }}>
                            Quality First
                        </h3>
                        <p style={{ fontSize: '16px', color: '#666', lineHeight: '1.6' }}>
                            Every product is carefully selected and tested to meet the highest safety standards.
                        </p>
                    </div>

                    <div style={{
                        background: 'white',
                        padding: '40px',
                        borderRadius: '25px',
                        boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                        textAlign: 'center',
                        transition: 'transform 0.3s'
                    }}>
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
                            <Shield size={40} color="white" />
                        </div>
                        <h3 style={{ fontSize: '24px', fontWeight: 'bold', color: '#E53E3E', marginBottom: '15px' }}>
                            Safe & Certified
                        </h3>
                        <p style={{ fontSize: '16px', color: '#666', lineHeight: '1.6' }}>
                            All toys are pediatrician-approved and made from eco-friendly, toxin-free materials.
                        </p>
                    </div>

                    <div style={{
                        background: 'white',
                        padding: '40px',
                        borderRadius: '25px',
                        boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                        textAlign: 'center',
                        transition: 'transform 0.3s'
                    }}>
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
                            <Truck size={40} color="white" />
                        </div>
                        <h3 style={{ fontSize: '24px', fontWeight: 'bold', color: '#E53E3E', marginBottom: '15px' }}>
                            Fast Delivery
                        </h3>
                        <p style={{ fontSize: '16px', color: '#666', lineHeight: '1.6' }}>
                            Quick and safe pan-India delivery to bring smiles to your doorstep.
                        </p>
                    </div>

                    <div style={{
                        background: 'white',
                        padding: '40px',
                        borderRadius: '25px',
                        boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                        textAlign: 'center',
                        transition: 'transform 0.3s'
                    }}>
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
                            <Award size={40} color="white" />
                        </div>
                        <h3 style={{ fontSize: '24px', fontWeight: 'bold', color: '#E53E3E', marginBottom: '15px' }}>
                            Parent Approved
                        </h3>
                        <p style={{ fontSize: '16px', color: '#666', lineHeight: '1.6' }}>
                            Curated by parents who understand what children need and love.
                        </p>
                    </div>
                </div>
            </section>

            {/* Mission Section */}
            <section style={{
                background: '#FFF5F5',
                padding: '80px 20px',
                textAlign: 'center'
            }}>
                <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                    <h2 style={{ fontSize: '36px', fontWeight: 'bold', color: '#E53E3E', marginBottom: '30px' }}>
                        Our Mission
                    </h2>
                    <p style={{ fontSize: '20px', lineHeight: '1.8', color: '#555' }}>
                        To create a magical shopping experience where parents find trusted, high-quality toys
                        that inspire imagination, learning, and endless fun for their children. We're committed
                        to making childhood more colorful, one toy at a time!
                    </p>
                </div>
            </section>
        </div>
    );
};

export default About;
