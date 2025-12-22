"""
Inventory Routes - Define API endpoints for inventory management
"""
from flask import Blueprint
from app.controllers.inventory_controller import InventoryController

# Create blueprint
bp = Blueprint('inventory', __name__, url_prefix='/api/inventory')

# Category routes
bp.route('/categories', methods=['GET'])(InventoryController.get_categories)
bp.route('/categories', methods=['POST'])(InventoryController.create_category)

# Toy routes
bp.route('', methods=['GET'])(InventoryController.get_all_toys)
bp.route('/<int:toy_id>', methods=['GET'])(InventoryController.get_toy_by_id)
bp.route('', methods=['POST'])(InventoryController.add_toy)
bp.route('/<int:toy_id>', methods=['PUT'])(InventoryController.update_toy)
bp.route('/<int:toy_id>', methods=['DELETE'])(InventoryController.delete_toy)
bp.route('/low-stock', methods=['GET'])(InventoryController.get_low_stock)
bp.route('/import-csv', methods=['POST'])(InventoryController.import_from_csv)
