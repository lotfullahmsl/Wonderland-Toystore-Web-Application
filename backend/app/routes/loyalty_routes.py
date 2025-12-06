"""
Loyalty Routes - Define loyalty program endpoints
"""
from flask import Blueprint
from app.controllers.loyalty_controller import LoyaltyController

# Create blueprint
bp = Blueprint('loyalty', __name__, url_prefix='/api/loyalty')

# Define routes
bp.route('/points', methods=['GET'])(LoyaltyController.get_loyalty_points)
bp.route('/redeem', methods=['POST'])(LoyaltyController.redeem_points)
bp.route('/tiers', methods=['GET'])(LoyaltyController.get_tier_benefits)
bp.route('/calculate-discount', methods=['POST'])(LoyaltyController.calculate_tier_discount)
