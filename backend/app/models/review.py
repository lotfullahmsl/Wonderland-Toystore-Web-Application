"""
Review Model - Stores product reviews and ratings
"""
from app import db
from datetime import datetime

class Review(db.Model):
    """Review model for product ratings and reviews"""
    
    __tablename__ = 'reviews'
    
    # Primary Key
    review_id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    
    # Foreign Keys
    toy_id = db.Column(db.Integer, db.ForeignKey('toys.toy_id'), nullable=False, index=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.user_id'), nullable=False, index=True)
    
    # Review Data
    rating = db.Column(db.Integer, nullable=False)  # 1-5 stars
    review_title = db.Column(db.String(100), nullable=True)
    review_text = db.Column(db.Text, nullable=True)
    
    # Helpful votes
    helpful_count = db.Column(db.Integer, default=0)
    
    # Verification
    verified_purchase = db.Column(db.Boolean, default=False)
    
    # Timestamps
    created_at = db.Column(db.DateTime, default=datetime.utcnow, nullable=False)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Relationships
    toy = db.relationship('Toy', backref='reviews', lazy=True)
    user = db.relationship('User', backref='reviews', lazy=True)
    
    def __repr__(self):
        return f'<Review {self.review_id} - Toy {self.toy_id} by User {self.user_id}>'
    
    def to_dict(self):
        """Convert review object to dictionary"""
        return {
            'review_id': self.review_id,
            'toy_id': self.toy_id,
            'toy_name': self.toy.name if self.toy else None,
            'user_id': self.user_id,
            'user_name': self.user.name if self.user else 'Anonymous',
            'rating': self.rating,
            'review_title': self.review_title,
            'review_text': self.review_text,
            'helpful_count': self.helpful_count,
            'verified_purchase': self.verified_purchase,
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'updated_at': self.updated_at.isoformat() if self.updated_at else None
        }
