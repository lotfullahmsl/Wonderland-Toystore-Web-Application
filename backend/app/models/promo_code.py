"""
Promo Code Model - Stores promotional discount codes
"""
from app import db
from datetime import datetime

class PromoCode(db.Model):
    """PromoCode model for promotional discounts"""
    
    __tablename__ = 'promo_codes'
    
    # Primary Key
    promo_id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    
    # Promo Code Fields
    code = db.Column(db.String(50), unique=True, nullable=False, index=True)
    discount_percentage = db.Column(db.Numeric(5, 2), nullable=False)  # 0.00 to 100.00
    description = db.Column(db.String(255), nullable=True)
    
    # Optional category filter
    category_id = db.Column(db.Integer, db.ForeignKey('categories.category_id'), nullable=True, index=True)
    
    # Usage tracking
    expiry_date = db.Column(db.DateTime, nullable=False, index=True)
    max_uses = db.Column(db.Integer, nullable=False, default=100)
    current_uses = db.Column(db.Integer, nullable=False, default=0)
    
    # Timestamps
    created_at = db.Column(db.DateTime, default=datetime.utcnow, nullable=False)
    
    # Relationships
    category = db.relationship('Category', backref='promo_codes', lazy=True)
    
    def __repr__(self):
        return f'<PromoCode {self.code}>'
    
    def is_valid(self):
        """Check if promo code is still valid"""
        if datetime.utcnow() > self.expiry_date:
            return False, "Promo code has expired"
        
        if self.current_uses >= self.max_uses:
            return False, "Promo code usage limit reached"
        
        return True, "Valid"
    
    def to_dict(self):
        """Convert promo code object to dictionary"""
        is_valid, message = self.is_valid()
        
        return {
            'promo_id': self.promo_id,
            'code': self.code,
            'discount_percentage': float(self.discount_percentage),
            'description': self.description,
            'category_id': self.category_id,
            'category_name': self.category.name if self.category else 'All Categories',
            'expiry_date': self.expiry_date.isoformat() if self.expiry_date else None,
            'max_uses': self.max_uses,
            'current_uses': self.current_uses,
            'remaining_uses': self.max_uses - self.current_uses,
            'is_valid': is_valid,
            'status_message': message,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }
