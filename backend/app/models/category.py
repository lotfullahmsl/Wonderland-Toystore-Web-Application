"""
Category Model - Stores toy categories
"""
from app import db

class Category(db.Model):
    """Category model for toy classification"""
    
    __tablename__ = 'categories'
    
    # Primary Key
    category_id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    
    # Category Fields
    name = db.Column(db.String(100), unique=True, nullable=False)
    description = db.Column(db.Text, nullable=True)
    
    # Relationships
    toys = db.relationship('Toy', backref='category', lazy=True, cascade='all, delete-orphan')
    
    def __repr__(self):
        return f'<Category {self.name}>'
    
    def to_dict(self):
        """Convert category object to dictionary"""
        return {
            'category_id': self.category_id,
            'name': self.name,
            'description': self.description
        }
