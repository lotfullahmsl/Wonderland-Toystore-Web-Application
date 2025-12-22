"""
Purchase Order Model - Represents purchase orders for restocking toys
Normalized to 3NF
"""
from app import db
from datetime import datetime

class PurchaseOrder(db.Model):
    """Purchase Order model for managing toy reorders"""
    __tablename__ = 'purchase_orders'
    
    po_id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    supplier_id = db.Column(db.Integer, db.ForeignKey('suppliers.supplier_id', ondelete='RESTRICT', onupdate='CASCADE'), nullable=False)
    toy_id = db.Column(db.Integer, db.ForeignKey('toys.toy_id', ondelete='RESTRICT', onupdate='CASCADE'), nullable=False)
    created_by = db.Column(db.Integer, db.ForeignKey('users.user_id', ondelete='RESTRICT', onupdate='CASCADE'), nullable=False)
    quantity_ordered = db.Column(db.Integer, nullable=False)
    unit_cost = db.Column(db.Numeric(10, 2), nullable=False)
    total_cost = db.Column(db.Numeric(10, 2), nullable=False)
    status = db.Column(db.Enum('pending', 'approved', 'received', 'cancelled', name='po_status'), nullable=False, default='pending')
    order_date = db.Column(db.DateTime, nullable=False, default=datetime.utcnow)
    expected_delivery_date = db.Column(db.Date, nullable=True)
    notes = db.Column(db.Text, nullable=True)
    received_date = db.Column(db.DateTime, nullable=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Relationships
    toy = db.relationship('Toy', backref='purchase_orders')
    admin = db.relationship('User', backref='created_purchase_orders')
    
    def __repr__(self):
        return f'<PurchaseOrder PO#{self.po_id} - {self.status}>'
    
    def to_dict(self):
        """Convert purchase order to dictionary"""
        return {
            'po_id': self.po_id,
            'supplier_id': self.supplier_id,
            'supplier_name': self.supplier.name if self.supplier else None,
            'supplier_email': self.supplier.email if self.supplier else None,
            'supplier_phone': self.supplier.phone if self.supplier else None,
            'toy_id': self.toy_id,
            'toy_name': self.toy.name if self.toy else None,
            'toy_current_stock': self.toy.stock if self.toy else None,
            'created_by': self.created_by,
            'admin_name': self.admin.name if self.admin else None,
            'quantity_ordered': self.quantity_ordered,
            'unit_cost': float(self.unit_cost) if self.unit_cost else 0,
            'total_cost': float(self.total_cost) if self.total_cost else 0,
            'status': self.status,
            'order_date': self.order_date.isoformat() if self.order_date else None,
            'expected_delivery_date': self.expected_delivery_date.isoformat() if self.expected_delivery_date else None,
            'received_date': self.received_date.isoformat() if self.received_date else None,
            'notes': self.notes,
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'updated_at': self.updated_at.isoformat() if self.updated_at else None
        }
    
    def calculate_total_cost(self):
        """Calculate total cost based on quantity and unit cost"""
        self.total_cost = self.quantity_ordered * self.unit_cost
        return self.total_cost
