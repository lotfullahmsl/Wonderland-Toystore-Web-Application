"""
Loyalty Point Model - Stores customer loyalty program data
"""
from app import db
from datetime import datetime

class LoyaltyPoint(db.Model):
    """LoyaltyPoint model for customer loyalty program"""
    
    __tablename__ = 'loyalty_points'
    
    # Primary Key
    loyalty_id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    
    # Foreign Key (One-to-One with User)
    user_id = db.Column(db.Integer, db.ForeignKey('users.user_id'), unique=True, nullable=False, index=True)
    
    # Points tracking
    total_points = db.Column(db.Integer, nullable=False, default=0)  # Current balance
    points_earned = db.Column(db.Integer, nullable=False, default=0)  # Lifetime earned
    points_redeemed = db.Column(db.Integer, nullable=False, default=0)  # Lifetime redeemed
    
    # Tier system
    tier = db.Column(db.Enum('bronze', 'silver', 'gold'), nullable=False, default='bronze', index=True)
    tier_updated_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    # Timestamps
    created_at = db.Column(db.DateTime, default=datetime.utcnow, nullable=False)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False)
    
    def __repr__(self):
        return f'<LoyaltyPoint user_id={self.user_id} tier={self.tier}>'
    
    def calculate_tier(self):
        """
        Calculate tier based on total points earned
        Bronze: 0-499 points (0% discount)
        Silver: 500-999 points (5% discount)
        Gold: 1000+ points (10% discount)
        """
        old_tier = self.tier
        
        if self.points_earned >= 1000:
            new_tier = 'gold'
        elif self.points_earned >= 500:
            new_tier = 'silver'
        else:
            new_tier = 'bronze'
        
        if new_tier != old_tier:
            self.tier = new_tier
            self.tier_updated_at = datetime.utcnow()
            return True, old_tier, new_tier
        
        return False, old_tier, old_tier
    
    def get_tier_discount(self):
        """Get discount percentage for current tier"""
        tier_discounts = {
            'bronze': 0,
            'silver': 5,
            'gold': 10
        }
        return tier_discounts.get(self.tier, 0)
    
    def get_points_to_next_tier(self):
        """Calculate points needed to reach next tier"""
        if self.tier == 'gold':
            return 0  # Already at highest tier
        elif self.tier == 'silver':
            return 1000 - self.points_earned
        else:  # bronze
            return 500 - self.points_earned
    
    def to_dict(self):
        """Convert loyalty point object to dictionary"""
        return {
            'loyalty_id': self.loyalty_id,
            'user_id': self.user_id,
            'total_points': self.total_points,
            'points_earned': self.points_earned,
            'points_redeemed': self.points_redeemed,
            'tier': self.tier,
            'tier_discount': self.get_tier_discount(),
            'points_to_next_tier': self.get_points_to_next_tier(),
            'tier_updated_at': self.tier_updated_at.isoformat() if self.tier_updated_at else None,
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'updated_at': self.updated_at.isoformat() if self.updated_at else None
        }
