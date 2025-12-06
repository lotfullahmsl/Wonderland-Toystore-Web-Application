"""
Loyalty Service - Business logic for loyalty program
"""
from app import db
from app.models.loyalty_point import LoyaltyPoint
from app.models.user import User

class LoyaltyService:
    """Service class for loyalty program operations"""
    
    @staticmethod
    def initialize_loyalty_account(user_id):
        """
        Initialize loyalty account for new user
        Called automatically when user registers
        """
        # Check if account already exists
        existing = LoyaltyPoint.query.filter_by(user_id=user_id).first()
        if existing:
            return existing, "Loyalty account already exists"
        
        # Create new loyalty account
        loyalty_account = LoyaltyPoint(
            user_id=user_id,
            total_points=0,
            points_earned=0,
            points_redeemed=0,
            tier='bronze'
        )
        
        try:
            db.session.add(loyalty_account)
            db.session.commit()
            return loyalty_account, "Loyalty account created successfully"
        except Exception as e:
            db.session.rollback()
            return None, f"Failed to create loyalty account: {str(e)}"
    
    @staticmethod
    def earn_points(user_id, order_amount):
        """
        Earn points on purchase
        1 point per $10 spent
        """
        loyalty_account = LoyaltyPoint.query.filter_by(user_id=user_id).first()
        
        if not loyalty_account:
            # Create account if doesn't exist
            loyalty_account, _ = LoyaltyService.initialize_loyalty_account(user_id)
        
        # Calculate points (1 point per $10)
        points_earned = int(order_amount / 10)
        
        if points_earned > 0:
            loyalty_account.total_points += points_earned
            loyalty_account.points_earned += points_earned
            
            # Check for tier upgrade
            upgraded, old_tier, new_tier = loyalty_account.calculate_tier()
            
            try:
                db.session.commit()
                
                message = f"Earned {points_earned} points"
                if upgraded:
                    message += f". Congratulations! Upgraded from {old_tier} to {new_tier} tier!"
                
                return loyalty_account, message, upgraded
            except Exception as e:
                db.session.rollback()
                return None, f"Failed to earn points: {str(e)}", False
        
        return loyalty_account, "No points earned (minimum $10 required)", False
    
    @staticmethod
    def redeem_points(user_id, points_to_redeem):
        """
        Redeem points for discount
        100 points = $10 discount
        """
        loyalty_account = LoyaltyPoint.query.filter_by(user_id=user_id).first()
        
        if not loyalty_account:
            return None, 0, "Loyalty account not found"
        
        # Validate points
        if points_to_redeem <= 0:
            return None, 0, "Points to redeem must be positive"
        
        if points_to_redeem > loyalty_account.total_points:
            return None, 0, f"Insufficient points. You have {loyalty_account.total_points} points"
        
        if points_to_redeem % 100 != 0:
            return None, 0, "Points must be redeemed in multiples of 100"
        
        # Calculate discount (100 points = $10)
        discount_amount = (points_to_redeem / 100) * 10
        
        # Deduct points
        loyalty_account.total_points -= points_to_redeem
        loyalty_account.points_redeemed += points_to_redeem
        
        try:
            db.session.commit()
            return loyalty_account, discount_amount, f"Redeemed {points_to_redeem} points for ${discount_amount} discount"
        except Exception as e:
            db.session.rollback()
            return None, 0, f"Failed to redeem points: {str(e)}"
    
    @staticmethod
    def get_loyalty_account(user_id):
        """Get user's loyalty account"""
        loyalty_account = LoyaltyPoint.query.filter_by(user_id=user_id).first()
        
        if not loyalty_account:
            # Create account if doesn't exist
            loyalty_account, _ = LoyaltyService.initialize_loyalty_account(user_id)
        
        return loyalty_account
    
    @staticmethod
    def get_tier_benefits():
        """Get information about all tiers"""
        return {
            'tiers': [
                {
                    'name': 'bronze',
                    'points_required': 0,
                    'discount_percentage': 0,
                    'benefits': ['Earn 1 point per $10 spent', 'Redeem points for discounts']
                },
                {
                    'name': 'silver',
                    'points_required': 500,
                    'discount_percentage': 5,
                    'benefits': ['All Bronze benefits', '5% discount on all purchases', 'Priority customer support']
                },
                {
                    'name': 'gold',
                    'points_required': 1000,
                    'discount_percentage': 10,
                    'benefits': ['All Silver benefits', '10% discount on all purchases', 'Exclusive early access to new products', 'Free shipping']
                }
            ],
            'redemption_rate': '100 points = $10 discount'
        }
    
    @staticmethod
    def apply_tier_discount(user_id, cart_total):
        """Apply tier-based discount to cart"""
        loyalty_account = LoyaltyService.get_loyalty_account(user_id)
        
        if not loyalty_account:
            return 0, "No loyalty account"
        
        discount_percentage = loyalty_account.get_tier_discount()
        
        if discount_percentage > 0:
            discount_amount = (discount_percentage / 100) * cart_total
            return round(discount_amount, 2), f"{discount_percentage}% {loyalty_account.tier} tier discount applied"
        
        return 0, "No tier discount available"
