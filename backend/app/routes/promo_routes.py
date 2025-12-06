"""
Promo Code Routes - Define promotional code endpoints
"""
from flask import Blueprint
from app.controllers.promo_controller import PromoController

# Create blueprint
bp = Blueprint('promo_codes', __name__, url_prefix='/api/promo-codes')

# Define routes
bp.route('', methods=['POST'])(PromoController.create_promo_code)
bp.route('', methods=['GET'])(PromoController.get_all_promo_codes)
bp.route('/validate', methods=['POST'])(PromoController.validate_promo_code)
bp.route('/<int:promo_id>/stats', methods=['GET'])(PromoController.get_promo_stats)
bp.route('/<int:promo_id>', methods=['DELETE'])(PromoController.delete_promo_code)
