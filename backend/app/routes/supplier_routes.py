"""
Supplier Routes - Define API endpoints for supplier management
"""
from flask import Blueprint
from app.controllers.supplier_controller import SupplierController

supplier_bp = Blueprint('suppliers', __name__, url_prefix='/api/suppliers')

# Supplier CRUD routes
supplier_bp.route('', methods=['GET'])(SupplierController.get_all_suppliers)
supplier_bp.route('', methods=['POST'])(SupplierController.create_supplier)
supplier_bp.route('/<int:supplier_id>', methods=['GET'])(SupplierController.get_supplier_by_id)
supplier_bp.route('/<int:supplier_id>', methods=['PUT'])(SupplierController.update_supplier)
supplier_bp.route('/<int:supplier_id>', methods=['DELETE'])(SupplierController.delete_supplier)

# Supplier purchase orders
supplier_bp.route('/<int:supplier_id>/purchase-orders', methods=['GET'])(SupplierController.get_supplier_purchase_orders)

# Cost comparison
supplier_bp.route('/cost-comparison/<int:toy_id>', methods=['GET'])(SupplierController.get_cost_comparison)
