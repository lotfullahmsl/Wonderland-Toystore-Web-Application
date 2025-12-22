"""
Supplier Model - Represents toy suppliers
Normalized to 3NF
"""
from app import db
from datetime import datetime

class Supplier(db.Model):
    """Supplier model for managing toy suppliers"""
    __tablename__ = 'suppliers'
    
    supplier_id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    name = db.Column(db.String(255), nullable=False, unique=True)
    contact_person = db.Column(db.String(255), nullable=False)
    email = db.Column(db.String(255), nullable=False, unique=True)
    phone = db.Column(db.String(50), nullable=False)
    address = db.Column(db.Text, nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Relationships
    purchase_orders = db.relationship('PurchaseOrder', backref='supplier', lazy='dynamic')
    preferred_toys = db.relationship('Toy', backref='preferred_supplier', foreign_keys='Toy.preferred_supplier_id', lazy='dynamic')
    
    def __repr__(self):
        return f'<Supplier {self.name}>'
    
    def to_dict(self):
        """Convert supplier to dictionary"""
        return {
            'supplier_id': self.supplier_id,
            'name': self.name,
            'contact_person': self.contact_person,
            'email': self.email,
            'phone': self.phone,
            'address': self.address,
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'updated_at': self.updated_at.isoformat() if self.updated_at else None,
            'total_purchase_orders': self.purchase_orders.count()
        }
    
    def to_dict_detailed(self):
        """Convert supplier to dictionary with purchase order details"""
        return {
            'supplier_id': self.supplier_id,
            'name': self.name,
            'contact_person': self.contact_person,
            'email': self.email,
            'phone': self.phone,
            'address': self.address,
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'updated_at': self.updated_at.isoformat() if self.updated_at else None,
            'total_purchase_orders': self.purchase_orders.count(),
            'pending_orders': self.purchase_orders.filter_by(status='pending').count(),
            'approved_orders': self.purchase_orders.filter_by(status='approved').count(),
            'received_orders': self.purchase_orders.filter_by(status='received').count()
        }
