"""
Cart Model - Stores user shopping carts
"""
from app import db
from datetime import datetime

class Cart(db.Model):
    """Cart model for shopping cart management"""
    
    __tablename__ = 'carts'
    
    # Primary Key
    cart_id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    
    # Foreign Keys
    user_id = db.Column(db.Integer, db.ForeignKey('users.user_id'), nullable=False, index=True)
    toy_id = db.Column(db.Integer, db.ForeignKey('toys.toy_id'), nullable=False, index=True)
    
    # Cart Fields
    quantity = db.Column(db.Integer, default=1, nullable=False)
    
    # Timestamp
    added_at = db.Column(db.DateTime, default=datetime.utcnow, nullable=False)
    
    def __repr__(self):
        return f'<Cart user_id={self.user_id} toy_id={self.toy_id}>'
    
    def to_dict(self):
        """Convert cart object to dictionary"""
        return {
            'cart_id': self.cart_id,
            'user_id': self.user_id,
            'toy_id': self.toy_id,
            'toy': self.toy.to_dict() if self.toy else None,
            'quantity': self.quantity,
            'subtotal': float(self.toy.price * self.quantity) if self.toy else 0,
            'added_at': self.added_at.isoformat() if self.added_at else None
        }
