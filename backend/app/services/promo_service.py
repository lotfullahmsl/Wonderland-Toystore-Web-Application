"""
Promo Code Service - Business logic for promotional codes
"""
from app import db
from app.models.promo_code import PromoCode
from app.models.toy import Toy
from datetime import datetime

class PromoService:
    """Service class for promo code operations"""
    
    @staticmethod
    def create_promo_code(code, discount_percentage, expiry_date, max_uses=100, category_id=None, description=None):
        """
        Create new promo code
        FR-2.5: Admin Create Promo Codes
        """
        # Validate discount percentage
        if discount_percentage < 0 or discount_percentage > 100:
            return None, "Discount percentage must be between 0 and 100"
        
        # Check if code already exists
        existing_code = PromoCode.query.filter_by(code=code.upper()).first()
        if existing_code:
            return None, "Promo code already exists"
        
        # Parse expiry date
        try:
            expiry = datetime.fromisoformat(expiry_date) if isinstance(expiry_date, str) else expiry_date
        except:
            return None, "Invalid expiry date format"
        
        # Check expiry date is in future
        if expiry <= datetime.utcnow():
            return None, "Expiry date must be in the future"
        
        # Create promo code
        promo_code = PromoCode(
            code=code.upper(),
            discount_percentage=discount_percentage,
            description=description,
            category_id=category_id,
            expiry_date=expiry,
            max_uses=max_uses
        )
        
        try:
            db.session.add(promo_code)
            db.session.commit()
            return promo_code, "Promo code created successfully"
        except Exception as e:
            db.session.rollback()
            return None, f"Failed to create promo code: {str(e)}"
    
    @staticmethod
    def validate_promo_code(code, cart_items=None):
        """
        Validate promo code
        FR-2.6: Validate Codes at Checkout
        """
        promo_code = PromoCode.query.filter_by(code=code.upper()).first()
        
        if not promo_code:
            return None, "Invalid promo code"
        
        # Check validity
        is_valid, message = promo_code.is_valid()
        if not is_valid:
            return None, message
        
        # If category filter exists, check if applicable to cart items
        applicable_items = []
        if cart_items and promo_code.category_id:
            for item in cart_items:
                toy = Toy.query.get(item.get('toy_id'))
                if toy and toy.category_id == promo_code.category_id:
                    applicable_items.append(item)
            
            if not applicable_items:
                return None, f"Promo code only applies to {promo_code.category.name} category"
        
        return promo_code, "Promo code is valid"
    
    @staticmethod
    def apply_promo_code(code, cart_total, cart_items=None):
        """
        Apply promo code and calculate discount
        """
        promo_code, message = PromoService.validate_promo_code(code, cart_items)
        
        if not promo_code:
            return None, 0, message
        
        # Calculate discount
        if promo_code.category_id and cart_items:
            # Calculate discount only for applicable category items
            applicable_total = sum(
                item.get('price', 0) * item.get('quantity', 0)
                for item in cart_items
                if Toy.query.get(item.get('toy_id')).category_id == promo_code.category_id
            )
            discount_amount = (float(promo_code.discount_percentage) / 100) * applicable_total
        else:
            # Apply to entire cart
            discount_amount = (float(promo_code.discount_percentage) / 100) * cart_total
        
        return promo_code, round(discount_amount, 2), "Discount applied successfully"
    
    @staticmethod
    def increment_promo_usage(promo_id):
        """
        Increment promo code usage counter
        FR-2.7: Track Code Redemptions
        """
        promo_code = PromoCode.query.get(promo_id)
        
        if not promo_code:
            return False, "Promo code not found"
        
        promo_code.current_uses += 1
        
        try:
            db.session.commit()
            return True, "Usage incremented"
        except Exception as e:
            db.session.rollback()
            return False, f"Failed to increment usage: {str(e)}"
    
    @staticmethod
    def get_all_promo_codes(include_expired=False):
        """Get all promo codes"""
        query = PromoCode.query
        
        if not include_expired:
            query = query.filter(PromoCode.expiry_date > datetime.utcnow())
        
        promo_codes = query.order_by(PromoCode.created_at.desc()).all()
        return [code.to_dict() for code in promo_codes]
    
    @staticmethod
    def get_promo_stats(promo_id):
        """
        Get promo code usage statistics
        FR-2.7: Track Code Redemptions
        """
        promo_code = PromoCode.query.get(promo_id)
        
        if not promo_code:
            return None, "Promo code not found"
        
        stats = {
            **promo_code.to_dict(),
            'usage_percentage': (promo_code.current_uses / promo_code.max_uses * 100) if promo_code.max_uses > 0 else 0,
            'total_savings': 0  # Would need to track this in orders
        }
        
        return stats, "Statistics retrieved"
    
    @staticmethod
    def delete_promo_code(promo_id):
        """Delete promo code"""
        promo_code = PromoCode.query.get(promo_id)
        
        if not promo_code:
            return False, "Promo code not found"
        
        try:
            db.session.delete(promo_code)
            db.session.commit()
            return True, "Promo code deleted successfully"
        except Exception as e:
            db.session.rollback()
            return False, f"Failed to delete promo code: {str(e)}"
