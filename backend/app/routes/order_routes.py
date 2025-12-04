"""
Order Routes - Define order management endpoints
"""
from flask import Blueprint
from app.controllers.order_controller import OrderController

# Create blueprint
bp = Blueprint('orders', __name__, url_prefix='/api/orders')

# Define routes
bp.route('/checkout', methods=['POST'])(OrderController.checkout)
bp.route('', methods=['GET'])(OrderController.get_user_orders)
bp.route('/all', methods=['GET'])(OrderController.get_all_orders)
bp.route('/<int:order_id>', methods=['GET'])(OrderController.get_order_details)
bp.route('/<int:order_id>/status', methods=['PUT'])(OrderController.update_order_status)
