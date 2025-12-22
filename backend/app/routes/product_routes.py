"""
Product Routes - Customer-facing product endpoints (PUBLIC - no auth required)
"""
from flask import Blueprint
from app.controllers.product_controller import ProductController

# Create blueprint for customer-facing product routes
bp = Blueprint('products', __name__, url_prefix='/api')

# Public category routes (no auth required)
bp.route('/categories', methods=['GET'])(ProductController.get_categories)

# Public product routes (no auth required)
bp.route('/products', methods=['GET'])(ProductController.get_all_products)
bp.route('/products/<int:toy_id>', methods=['GET'])(ProductController.get_product_by_id)
