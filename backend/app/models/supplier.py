"""
Supplier Model - Stores supplier information
"""
from app import db
from datetime import datetime

class Supplier(db.Model):
    """Supplier model for supplier management"""
    
    __tablename__ = 'suppliers'
    
    # Primary Key
    supplier_id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    
    # Supplier Fields
    name = db.Column(db.String(100), nullable=False, index=True)
    contact_person = db.Column(db.String(100), nullable=True)
    email = db.Column(db.String(120), nullable=False, index=True)
    phone = db.Column(db.String(20), nullable=True)
    address = db.Column(db.Text, nullable=True)
    
    # Timestamp
    created_at = db.Column(db.DateTime, default=datetime.utcnow, nullable=False)
    
    # Relationships
    purchase_orders = db.relationship('PurchaseOrder', backref='supplier', lazy=True, cascade='all, delete-orphan')
    
    def __repr__(self):
        return f'<Supplier {self.name}>'
    
    def to_dict(self):
        """Convert supplier object to dictionary"""
        return {
            'supplier_id': self.supplier_id,
            'name': self.name,
            'contact_person': self.contact_person,
            'email': self.email,
            'phone': self.phone,
            'address': self.address,
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'total_purchase_orders': len(self.purchase_orders) if self.purchase_orders else 0
        }
