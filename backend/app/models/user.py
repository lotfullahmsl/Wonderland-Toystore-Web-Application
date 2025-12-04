"""
User Model - Stores user accounts (customers and admins)
"""
from app import db
from datetime import datetime

class User(db.Model):
    """User model for authentication and profile management"""
    
    __tablename__ = 'users'
    
    # Primary Key
    user_id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    
    # Authentication Fields
    email = db.Column(db.String(255), unique=True, nullable=False, index=True)
    password = db.Column(db.String(255), nullable=False)
    
    # Profile Fields
    name = db.Column(db.String(255), nullable=True)
    address = db.Column(db.Text, nullable=True)
    
    # Role Field
    role = db.Column(db.Enum('customer', 'admin'), default='customer', nullable=False)
    
    # Timestamps
    created_at = db.Column(db.DateTime, default=datetime.utcnow, nullable=False)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False)
    
    # Relationships (will be added in Phase 2 and 3)
    # orders = db.relationship('Order', backref='user', lazy=True, cascade='all, delete-orphan')
    # carts = db.relationship('Cart', backref='user', lazy=True, cascade='all, delete-orphan')
    # loyalty_points = db.relationship('LoyaltyPoint', backref='user', uselist=False, cascade='all, delete-orphan')
    
    def __repr__(self):
        return f'<User {self.email}>'
    
    def to_dict(self):
        """Convert user object to dictionary"""
        return {
            'user_id': self.user_id,
            'email': self.email,
            'name': self.name,
            'address': self.address,
            'role': self.role,
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'updated_at': self.updated_at.isoformat() if self.updated_at else None
        }
