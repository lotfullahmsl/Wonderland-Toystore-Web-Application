"""
Review Routes - Define review endpoints
"""
from flask import Blueprint
from app.controllers.review_controller import ReviewController

# Create blueprint
bp = Blueprint('reviews', __name__, url_prefix='/api/reviews')

# Define routes
bp.route('', methods=['POST'])(ReviewController.create_review)
bp.route('/toy/<int:toy_id>', methods=['GET'])(ReviewController.get_toy_reviews)
bp.route('/toy/<int:toy_id>/summary', methods=['GET'])(ReviewController.get_toy_rating_summary)
bp.route('/user', methods=['GET'])(ReviewController.get_user_reviews)
bp.route('/<int:review_id>', methods=['PUT'])(ReviewController.update_review)
bp.route('/<int:review_id>', methods=['DELETE'])(ReviewController.delete_review)
bp.route('/<int:review_id>/helpful', methods=['POST'])(ReviewController.mark_helpful)
