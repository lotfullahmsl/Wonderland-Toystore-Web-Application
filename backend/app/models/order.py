"""
Order Model - Stores customer orders
"""
from app import db
from datetime import datetime

class Order(db.Model):
    """Order model for order management"""
    
    __tablename__ = 'orders'
    
    # Primary Key
    order_id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    
    # Foreign Key
    user_id = db.Column(db.Integer, db.ForeignKey('users.user_id'), nullable=False, index=True)
    
    # Order Fields
    total_amount = db.Column(db.Numeric(10, 2), nullable=False)
    subtotal = db.Column(db.Numeric(10, 2), nullable=True)
    promo_discount = db.Column(db.Numeric(10, 2), default=0, nullable=True)
    loyalty_discount = db.Column(db.Numeric(10, 2), default=0, nullable=True)
    promo_code_used = db.Column(db.String(50), nullable=True)
    loyalty_points_earned = db.Column(db.Integer, default=0, nullable=True)
    status = db.Column(db.Enum('pending', 'shipped', 'delivered'), default='pending', nullable=False, index=True)
    shipping_address = db.Column(db.Text, nullable=False)
    
    # Timestamp
    created_at = db.Column(db.DateTime, default=datetime.utcnow, nullable=False)
    
    # Relationships
    order_items = db.relationship('OrderItem', backref='order', lazy=True, cascade='all, delete-orphan')
    
    def __repr__(self):
        return f'<Order {self.order_id}>'
    
    def to_dict(self):
        """Convert order object to dictionary"""
        return {
            'order_id': self.order_id,
            'user_id': self.user_id,
            'customer_name': self.user.name if self.user else 'Unknown',
            'customer_email': self.user.email if self.user else 'Unknown',
            'total_amount': float(self.total_amount),
            'subtotal': float(self.subtotal) if self.subtotal else 0,
            'promo_discount': float(self.promo_discount) if self.promo_discount else 0,
            'loyalty_discount': float(self.loyalty_discount) if self.loyalty_discount else 0,
            'promo_code_used': self.promo_code_used,
            'loyalty_points_earned': self.loyalty_points_earned or 0,
            'status': self.status,
            'shipping_address': self.shipping_address,
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'items': [item.to_dict() for item in self.order_items] if self.order_items else []
        }


class OrderItem(db.Model):
    """OrderItem model - Junction table for orders and toys"""
    
    __tablename__ = 'order_items'
    
    # Primary Key
    order_item_id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    
    # Foreign Keys
    order_id = db.Column(db.Integer, db.ForeignKey('orders.order_id'), nullable=False, index=True)
    toy_id = db.Column(db.Integer, db.ForeignKey('toys.toy_id'), nullable=False, index=True)
    
    # Order Item Fields
    quantity = db.Column(db.Integer, nullable=False)
    price_at_purchase = db.Column(db.Numeric(10, 2), nullable=False)  # Price at time of order
    
    def __repr__(self):
        return f'<OrderItem order_id={self.order_id} toy_id={self.toy_id}>'
    
    def to_dict(self):
        """Convert order item object to dictionary"""
        return {
            'order_item_id': self.order_item_id,
            'order_id': self.order_id,
            'toy_id': self.toy_id,
            'toy_name': self.toy.name if self.toy else None,
            'quantity': self.quantity,
            'price_at_purchase': float(self.price_at_purchase),
            'subtotal': float(self.price_at_purchase * self.quantity)
        }
