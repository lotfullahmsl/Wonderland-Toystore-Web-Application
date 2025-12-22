"""
Review Controller - Handle HTTP requests for reviews
"""
from flask import request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity, get_jwt
from app.services.review_service import ReviewService

class ReviewController:
    """Controller for review endpoints"""
    
    @staticmethod
    @jwt_required()
    def create_review():
        """
        POST /api/reviews
        Create a new review
        """
        user_id = int(get_jwt_identity())
        data = request.get_json()
        
        # Validate required fields
        if not data or not data.get('toy_id') or not data.get('rating'):
            return jsonify({
                'success': False,
                'message': 'Toy ID and rating are required',
                'error_code': 'MISSING_FIELDS'
            }), 400
        
        review, message = ReviewService.create_review(
            user_id=user_id,
            toy_id=data['toy_id'],
            rating=data['rating'],
            review_title=data.get('review_title'),
            review_text=data.get('review_text')
        )
        
        if review:
            return jsonify({
                'success': True,
                'message': message,
                'data': review
            }), 201
        else:
            return jsonify({
                'success': False,
                'message': message,
                'error_code': 'CREATE_REVIEW_FAILED'
            }), 400
    
    @staticmethod
    def get_toy_reviews(toy_id):
        """
        GET /api/reviews/toy/<toy_id>
        Get all reviews for a toy
        """
        limit = request.args.get('limit', type=int)
        offset = request.args.get('offset', default=0, type=int)
        
        reviews = ReviewService.get_toy_reviews(toy_id, limit, offset)
        
        return jsonify({
            'success': True,
            'data': reviews,
            'count': len(reviews)
        }), 200
    
    @staticmethod
    def get_toy_rating_summary(toy_id):
        """
        GET /api/reviews/toy/<toy_id>/summary
        Get rating summary for a toy
        """
        summary, message = ReviewService.get_toy_rating_summary(toy_id)
        
        if summary:
            return jsonify({
                'success': True,
                'data': summary
            }), 200
        else:
            return jsonify({
                'success': False,
                'message': message,
                'error_code': 'TOY_NOT_FOUND'
            }), 404
    
    @staticmethod
    @jwt_required()
    def get_user_reviews():
        """
        GET /api/reviews/user
        Get current user's reviews
        """
        user_id = int(get_jwt_identity())
        reviews = ReviewService.get_user_reviews(user_id)
        
        return jsonify({
            'success': True,
            'data': reviews,
            'count': len(reviews)
        }), 200
    
    @staticmethod
    @jwt_required()
    def update_review(review_id):
        """
        PUT /api/reviews/<review_id>
        Update a review
        """
        user_id = int(get_jwt_identity())
        data = request.get_json()
        
        review, message = ReviewService.update_review(
            review_id=review_id,
            user_id=user_id,
            rating=data.get('rating'),
            review_title=data.get('review_title'),
            review_text=data.get('review_text')
        )
        
        if review:
            return jsonify({
                'success': True,
                'message': message,
                'data': review
            }), 200
        else:
            return jsonify({
                'success': False,
                'message': message,
                'error_code': 'UPDATE_REVIEW_FAILED'
            }), 400
    
    @staticmethod
    @jwt_required()
    def delete_review(review_id):
        """
        DELETE /api/reviews/<review_id>
        Delete a review
        """
        user_id = int(get_jwt_identity())
        claims = get_jwt()
        is_admin = claims.get('role') == 'admin'
        
        success, message = ReviewService.delete_review(review_id, user_id, is_admin)
        
        if success:
            return jsonify({
                'success': True,
                'message': message
            }), 200
        else:
            return jsonify({
                'success': False,
                'message': message,
                'error_code': 'DELETE_REVIEW_FAILED'
            }), 400
    
    @staticmethod
    @jwt_required()
    def mark_helpful(review_id):
        """
        POST /api/reviews/<review_id>/helpful
        Mark review as helpful
        """
        review, message = ReviewService.mark_helpful(review_id)
        
        if review:
            return jsonify({
                'success': True,
                'message': message,
                'data': review
            }), 200
        else:
            return jsonify({
                'success': False,
                'message': message,
                'error_code': 'REVIEW_NOT_FOUND'
            }), 404
