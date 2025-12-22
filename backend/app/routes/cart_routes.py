"""
Cart Routes - Define cart management endpoints
"""
from flask import Blueprint
from app.controllers.cart_controller import CartController

# Create blueprint
bp = Blueprint('cart', __name__, url_prefix='/api/cart')

# Define routes
bp.route('', methods=['GET'])(CartController.get_cart)
bp.route('/add', methods=['POST'])(CartController.add_to_cart)
bp.route('/<int:cart_id>', methods=['PUT'])(CartController.update_cart_item)
bp.route('/<int:cart_id>', methods=['DELETE'])(CartController.remove_from_cart)
bp.route('/clear', methods=['DELETE'])(CartController.clear_cart)
