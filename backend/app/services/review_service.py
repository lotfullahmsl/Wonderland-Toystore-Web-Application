"""
Review Service - Business logic for product reviews
"""
from app import db
from app.models.review import Review
from app.models.toy import Toy
from app.models.order import Order, OrderItem
from sqlalchemy import func

class ReviewService:
    """Service class for review operations"""
    
    @staticmethod
    def create_review(user_id, toy_id, rating, review_title=None, review_text=None):
        """Create a new review"""
        # Validate rating
        if rating < 1 or rating > 5:
            return None, "Rating must be between 1 and 5 stars"
        
        # Check if toy exists
        toy = Toy.query.get(toy_id)
        if not toy:
            return None, "Product not found"
        
        # Check if user already reviewed this toy
        existing_review = Review.query.filter_by(user_id=user_id, toy_id=toy_id).first()
        if existing_review:
            return None, "You have already reviewed this product"
        
        # Check if user purchased this toy (for verified purchase badge)
        verified_purchase = ReviewService._check_verified_purchase(user_id, toy_id)
        
        # Create review
        review = Review(
            user_id=user_id,
            toy_id=toy_id,
            rating=rating,
            review_title=review_title,
            review_text=review_text,
            verified_purchase=verified_purchase
        )
        
        try:
            db.session.add(review)
            db.session.commit()
            return review.to_dict(), "Review submitted successfully"
        except Exception as e:
            db.session.rollback()
            return None, f"Failed to submit review: {str(e)}"
    
    @staticmethod
    def _check_verified_purchase(user_id, toy_id):
        """Check if user purchased this toy"""
        # Query to check if user has an order with this toy
        order_item = db.session.query(OrderItem).join(Order).filter(
            Order.user_id == user_id,
            OrderItem.toy_id == toy_id,
            Order.status.in_(['delivered', 'shipped'])
        ).first()
        
        return order_item is not None
    
    @staticmethod
    def get_toy_reviews(toy_id, limit=None, offset=0):
        """Get all reviews for a toy"""
        query = Review.query.filter_by(toy_id=toy_id).order_by(Review.created_at.desc())
        
        if limit:
            query = query.limit(limit).offset(offset)
        
        reviews = query.all()
        return [review.to_dict() for review in reviews]
    
    @staticmethod
    def get_user_reviews(user_id):
        """Get all reviews by a user"""
        reviews = Review.query.filter_by(user_id=user_id).order_by(Review.created_at.desc()).all()
        return [review.to_dict() for review in reviews]
    
    @staticmethod
    def get_toy_rating_summary(toy_id):
        """Get rating summary for a toy"""
        toy = Toy.query.get(toy_id)
        if not toy:
            return None, "Product not found"
        
        # Get rating distribution
        rating_distribution = db.session.query(
            Review.rating,
            func.count(Review.review_id).label('count')
        ).filter_by(toy_id=toy_id).group_by(Review.rating).all()
        
        distribution = {i: 0 for i in range(1, 6)}
        for rating, count in rating_distribution:
            distribution[rating] = count
        
        return {
            'toy_id': toy_id,
            'average_rating': float(toy.average_rating) if hasattr(toy, 'average_rating') else 0,
            'review_count': toy.review_count if hasattr(toy, 'review_count') else 0,
            'rating_distribution': distribution
        }, "Rating summary retrieved"
    
    @staticmethod
    def update_review(review_id, user_id, rating=None, review_title=None, review_text=None):
        """Update an existing review"""
        review = Review.query.get(review_id)
        
        if not review:
            return None, "Review not found"
        
        # Check ownership
        if review.user_id != user_id:
            return None, "You can only edit your own reviews"
        
        # Update fields
        if rating is not None:
            if rating < 1 or rating > 5:
                return None, "Rating must be between 1 and 5 stars"
            review.rating = rating
        
        if review_title is not None:
            review.review_title = review_title
        
        if review_text is not None:
            review.review_text = review_text
        
        try:
            db.session.commit()
            return review.to_dict(), "Review updated successfully"
        except Exception as e:
            db.session.rollback()
            return None, f"Failed to update review: {str(e)}"
    
    @staticmethod
    def delete_review(review_id, user_id, is_admin=False):
        """Delete a review"""
        review = Review.query.get(review_id)
        
        if not review:
            return False, "Review not found"
        
        # Check ownership (users can delete their own, admins can delete any)
        if not is_admin and review.user_id != user_id:
            return False, "You can only delete your own reviews"
        
        try:
            db.session.delete(review)
            db.session.commit()
            return True, "Review deleted successfully"
        except Exception as e:
            db.session.rollback()
            return False, f"Failed to delete review: {str(e)}"
    
    @staticmethod
    def mark_helpful(review_id):
        """Increment helpful count"""
        review = Review.query.get(review_id)
        
        if not review:
            return None, "Review not found"
        
        review.helpful_count += 1
        
        try:
            db.session.commit()
            return review.to_dict(), "Marked as helpful"
        except Exception as e:
            db.session.rollback()
            return None, f"Failed to mark as helpful: {str(e)}"
