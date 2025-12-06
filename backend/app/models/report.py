"""
Report Model - Stores generated sales and stock reports
"""
from app import db
from datetime import datetime
import json

class Report(db.Model):
    """Report model for storing generated reports"""
    
    __tablename__ = 'reports'
    
    # Primary Key
    report_id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    
    # Foreign Key
    admin_id = db.Column(db.Integer, db.ForeignKey('users.user_id'), nullable=False, index=True)
    
    # Report Fields
    type = db.Column(db.Enum('sales', 'stock', 'inventory', 'trends'), nullable=False, index=True)
    data = db.Column(db.JSON, nullable=False)  # JSON field with report content
    
    # Timestamp
    generated_at = db.Column(db.DateTime, default=datetime.utcnow, nullable=False, index=True)
    
    def __repr__(self):
        return f'<Report {self.report_id} - {self.type}>'
    
    def to_dict(self):
        """Convert report object to dictionary"""
        return {
            'report_id': self.report_id,
            'admin_id': self.admin_id,
            'type': self.type,
            'data': self.data,
            'generated_at': self.generated_at.isoformat() if self.generated_at else None
        }
