"""
Toy Model - Stores toy inventory with category-specific attributes
"""
from app import db
from datetime import datetime
import json

class Toy(db.Model):
    """Toy model for inventory management"""
    
    __tablename__ = 'toys'
    
    # Primary Key
    toy_id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    
    # Foreign Keys
    category_id = db.Column(db.Integer, db.ForeignKey('categories.category_id'), nullable=False, index=True)
    preferred_supplier_id = db.Column(db.Integer, db.ForeignKey('suppliers.supplier_id'), nullable=True, index=True)
    
    # Toy Fields
    name = db.Column(db.String(255), nullable=False)
    price = db.Column(db.Numeric(10, 2), nullable=False)
    stock = db.Column(db.Integer, default=0, nullable=False, index=True)
    
    # JSON field for category-specific attributes (polymorphism)
    # Example: {"voltage": "9V", "battery_life": "6 months"} for ElectronicToy
    attributes = db.Column(db.JSON, nullable=True)
    
    # Image
    image_url = db.Column(db.String(500), nullable=True)
    
    # Ratings (auto-updated by triggers)
    average_rating = db.Column(db.Numeric(3, 2), default=0.00, nullable=False)
    review_count = db.Column(db.Integer, default=0, nullable=False)
    
    # Timestamp
    created_at = db.Column(db.DateTime, default=datetime.utcnow, nullable=False)
    
    # Relationships
    cart_items = db.relationship('Cart', backref='toy', lazy=True, cascade='all, delete-orphan')
    order_items = db.relationship('OrderItem', backref='toy', lazy=True)
    
    def __repr__(self):
        return f'<Toy {self.name}>'
    
    def to_dict(self):
        """Convert toy object to dictionary"""
        return {
            'toy_id': self.toy_id,
            'category_id': self.category_id,
            'category_name': self.category.name if self.category else None,
            'name': self.name,
            'price': float(self.price),
            'stock': self.stock,
            'attributes': self.attributes,
            'image_url': self.image_url,
            'preferred_supplier_id': self.preferred_supplier_id,
            'preferred_supplier_name': self.preferred_supplier.name if self.preferred_supplier else None,
            'average_rating': float(self.average_rating) if self.average_rating else 0.0,
            'review_count': self.review_count,
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'low_stock': self.stock < 10
        }
    
    def is_in_stock(self, quantity=1):
        """Check if toy has sufficient stock"""
        return self.stock >= quantity
    
    def decrement_stock(self, quantity):
        """Decrease stock by quantity"""
        if self.stock >= quantity:
            self.stock -= quantity
            return True
        return False
