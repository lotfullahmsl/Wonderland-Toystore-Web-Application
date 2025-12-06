"""
Purchase Order Model - Stores purchase orders for inventory reordering
"""
from app import db
from datetime import datetime

class PurchaseOrder(db.Model):
    """PurchaseOrder model for tracking inventory reorders"""
    
    __tablename__ = 'purchase_orders'
    
    # Primary Key
    po_id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    
    # Foreign Keys
    supplier_id = db.Column(db.Integer, db.ForeignKey('suppliers.supplier_id'), nullable=False, index=True)
    toy_id = db.Column(db.Integer, db.ForeignKey('toys.toy_id'), nullable=False, index=True)
    created_by = db.Column(db.Integer, db.ForeignKey('users.user_id'), nullable=False)  # Admin who created
    
    # Purchase Order Fields
    quantity_ordered = db.Column(db.Integer, nullable=False)
    unit_cost = db.Column(db.Numeric(10, 2), nullable=False)
    total_cost = db.Column(db.Numeric(10, 2), nullable=False)
    
    # Status tracking
    status = db.Column(
        db.Enum('pending', 'approved', 'received', 'cancelled'),
        nullable=False,
        default='pending',
        index=True
    )
    
    # Dates
    order_date = db.Column(db.DateTime, default=datetime.utcnow, nullable=False)
    expected_delivery_date = db.Column(db.DateTime, nullable=True)
    
    # Additional info
    notes = db.Column(db.Text, nullable=True)
    
    # Timestamp
    created_at = db.Column(db.DateTime, default=datetime.utcnow, nullable=False)
    
    # Relationships
    toy = db.relationship('Toy', backref='purchase_orders', lazy=True)
    admin = db.relationship('User', backref='purchase_orders', lazy=True)
    
    def __repr__(self):
        return f'<PurchaseOrder {self.po_id} - {self.status}>'
    
    def to_dict(self):
        """Convert purchase order object to dictionary"""
        return {
            'po_id': self.po_id,
            'supplier_id': self.supplier_id,
            'supplier_name': self.supplier.name if self.supplier else None,
            'toy_id': self.toy_id,
            'toy_name': self.toy.name if self.toy else None,
            'created_by': self.created_by,
            'admin_name': self.admin.name if self.admin else None,
            'quantity_ordered': self.quantity_ordered,
            'unit_cost': float(self.unit_cost),
            'total_cost': float(self.total_cost),
            'status': self.status,
            'order_date': self.order_date.isoformat() if self.order_date else None,
            'expected_delivery_date': self.expected_delivery_date.isoformat() if self.expected_delivery_date else None,
            'notes': self.notes,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }
