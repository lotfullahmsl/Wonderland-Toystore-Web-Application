"""
Purchase Order Routes - Define API endpoints for purchase order management
"""
from flask import Blueprint
from app.controllers.purchase_order_controller import PurchaseOrderController

purchase_order_bp = Blueprint('purchase_orders', __name__, url_prefix='/api/purchase-orders')

# Purchase order CRUD routes
purchase_order_bp.route('', methods=['GET'])(PurchaseOrderController.get_all_purchase_orders)
purchase_order_bp.route('', methods=['POST'])(PurchaseOrderController.create_purchase_order)
purchase_order_bp.route('/<int:po_id>', methods=['GET'])(PurchaseOrderController.get_purchase_order_by_id)
purchase_order_bp.route('/<int:po_id>', methods=['PUT'])(PurchaseOrderController.update_purchase_order)
purchase_order_bp.route('/<int:po_id>', methods=['DELETE'])(PurchaseOrderController.delete_purchase_order)

# Purchase order status update
purchase_order_bp.route('/<int:po_id>/status', methods=['PUT'])(PurchaseOrderController.update_purchase_order_status)

# Auto-generate purchase orders
purchase_order_bp.route('/auto-generate', methods=['POST'])(PurchaseOrderController.auto_generate_purchase_orders)

# Statistics
purchase_order_bp.route('/statistics', methods=['GET'])(PurchaseOrderController.get_purchase_order_statistics)
