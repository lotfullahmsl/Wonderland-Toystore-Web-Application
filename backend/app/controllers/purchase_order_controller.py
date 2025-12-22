"""
Purchase Order Controller - Handle HTTP requests for purchase order management
"""
from flask import request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity, get_jwt
from app.services.purchase_order_service import PurchaseOrderService
from datetime import datetime

class PurchaseOrderController:
    """Controller for purchase order endpoints"""
    
    @staticmethod
    @jwt_required()
    def create_purchase_order():
        """
        POST /api/purchase-orders
        Create new purchase order (Admin only)
        """
        claims = get_jwt()
        role = claims.get('role', 'customer')
        
        if role != 'admin':
            return jsonify({
                'success': False,
                'message': 'Admin access required',
                'error_code': 'FORBIDDEN'
            }), 403
        
        admin_id = int(get_jwt_identity())
        data = request.get_json()
        
        # Validate required fields
        required_fields = ['supplier_id', 'toy_id', 'quantity_ordered', 'unit_cost']
        for field in required_fields:
            if not data or field not in data:
                return jsonify({
                    'success': False,
                    'message': f'{field} is required',
                    'error_code': 'MISSING_FIELDS'
                }), 400
        
        # Parse expected delivery date if provided
        expected_delivery_date = None
        if data.get('expected_delivery_date'):
            try:
                expected_delivery_date = datetime.strptime(data['expected_delivery_date'], '%Y-%m-%d').date()
            except ValueError:
                return jsonify({
                    'success': False,
                    'message': 'Invalid date format. Use YYYY-MM-DD',
                    'error_code': 'INVALID_DATE'
                }), 400
        
        po, message = PurchaseOrderService.create_purchase_order(
            supplier_id=data['supplier_id'],
            toy_id=data['toy_id'],
            created_by=admin_id,
            quantity_ordered=data['quantity_ordered'],
            unit_cost=data['unit_cost'],
            expected_delivery_date=expected_delivery_date,
            notes=data.get('notes')
        )
        
        if po:
            return jsonify({
                'success': True,
                'message': message,
                'data': po
            }), 201
        else:
            return jsonify({
                'success': False,
                'message': message,
                'error_code': 'CREATE_FAILED'
            }), 400
    
    @staticmethod
    @jwt_required()
    def get_all_purchase_orders():
        """
        GET /api/purchase-orders
        Get all purchase orders with optional filters (Admin only)
        """
        claims = get_jwt()
        role = claims.get('role', 'customer')
        
        if role != 'admin':
            return jsonify({
                'success': False,
                'message': 'Admin access required',
                'error_code': 'FORBIDDEN'
            }), 403
        
        status = request.args.get('status', None)
        supplier_id = request.args.get('supplier_id', None, type=int)
        toy_id = request.args.get('toy_id', None, type=int)
        page = int(request.args.get('page', 1))
        per_page = int(request.args.get('per_page', 20))
        
        result = PurchaseOrderService.get_all_purchase_orders(
            status=status,
            supplier_id=supplier_id,
            toy_id=toy_id,
            page=page,
            per_page=per_page
        )
        
        return jsonify({
            'success': True,
            'data': result
        }), 200
    
    @staticmethod
    @jwt_required()
    def get_purchase_order_by_id(po_id):
        """
        GET /api/purchase-orders/<po_id>
        Get purchase order details (Admin only)
        """
        claims = get_jwt()
        role = claims.get('role', 'customer')
        
        if role != 'admin':
            return jsonify({
                'success': False,
                'message': 'Admin access required',
                'error_code': 'FORBIDDEN'
            }), 403
        
        po, message = PurchaseOrderService.get_purchase_order_by_id(po_id)
        
        if po:
            return jsonify({
                'success': True,
                'data': po
            }), 200
        else:
            return jsonify({
                'success': False,
                'message': message,
                'error_code': 'NOT_FOUND'
            }), 404
    
    @staticmethod
    @jwt_required()
    def update_purchase_order_status(po_id):
        """
        PUT /api/purchase-orders/<po_id>/status
        Update purchase order status (Admin only)
        Automatically increments stock when status is 'received'
        """
        claims = get_jwt()
        role = claims.get('role', 'customer')
        
        if role != 'admin':
            return jsonify({
                'success': False,
                'message': 'Admin access required',
                'error_code': 'FORBIDDEN'
            }), 403
        
        admin_id = int(get_jwt_identity())
        data = request.get_json()
        
        if not data or not data.get('status'):
            return jsonify({
                'success': False,
                'message': 'Status is required',
                'error_code': 'MISSING_FIELDS'
            }), 400
        
        po, message = PurchaseOrderService.update_purchase_order_status(
            po_id=po_id,
            new_status=data['status'],
            admin_id=admin_id
        )
        
        if po:
            return jsonify({
                'success': True,
                'message': message,
                'data': po
            }), 200
        else:
            return jsonify({
                'success': False,
                'message': message,
                'error_code': 'UPDATE_FAILED'
            }), 400
    
    @staticmethod
    @jwt_required()
    def update_purchase_order(po_id):
        """
        PUT /api/purchase-orders/<po_id>
        Update purchase order details (Admin only)
        Only allowed for 'pending' status
        """
        claims = get_jwt()
        role = claims.get('role', 'customer')
        
        if role != 'admin':
            return jsonify({
                'success': False,
                'message': 'Admin access required',
                'error_code': 'FORBIDDEN'
            }), 403
        
        data = request.get_json()
        
        # Parse expected delivery date if provided
        expected_delivery_date = None
        if data.get('expected_delivery_date'):
            try:
                expected_delivery_date = datetime.strptime(data['expected_delivery_date'], '%Y-%m-%d').date()
            except ValueError:
                return jsonify({
                    'success': False,
                    'message': 'Invalid date format. Use YYYY-MM-DD',
                    'error_code': 'INVALID_DATE'
                }), 400
        
        po, message = PurchaseOrderService.update_purchase_order(
            po_id=po_id,
            quantity_ordered=data.get('quantity_ordered'),
            unit_cost=data.get('unit_cost'),
            expected_delivery_date=expected_delivery_date,
            notes=data.get('notes')
        )
        
        if po:
            return jsonify({
                'success': True,
                'message': message,
                'data': po
            }), 200
        else:
            return jsonify({
                'success': False,
                'message': message,
                'error_code': 'UPDATE_FAILED'
            }), 400
    
    @staticmethod
    @jwt_required()
    def delete_purchase_order(po_id):
        """
        DELETE /api/purchase-orders/<po_id>
        Delete purchase order (Admin only)
        Only allowed for 'pending' or 'cancelled' status
        """
        claims = get_jwt()
        role = claims.get('role', 'customer')
        
        if role != 'admin':
            return jsonify({
                'success': False,
                'message': 'Admin access required',
                'error_code': 'FORBIDDEN'
            }), 403
        
        result, message = PurchaseOrderService.delete_purchase_order(po_id)
        
        if result:
            return jsonify({
                'success': True,
                'message': message
            }), 200
        else:
            return jsonify({
                'success': False,
                'message': message,
                'error_code': 'DELETE_FAILED'
            }), 400
    
    @staticmethod
    @jwt_required()
    def auto_generate_purchase_orders():
        """
        POST /api/purchase-orders/auto-generate
        Auto-generate purchase orders for all low-stock toys (Admin only)
        """
        claims = get_jwt()
        role = claims.get('role', 'customer')
        
        if role != 'admin':
            return jsonify({
                'success': False,
                'message': 'Admin access required',
                'error_code': 'FORBIDDEN'
            }), 403
        
        admin_id = int(get_jwt_identity())
        data = request.get_json() or {}
        
        low_stock_threshold = data.get('low_stock_threshold', 10)
        target_stock = data.get('target_stock', 50)
        
        pos, message = PurchaseOrderService.auto_generate_purchase_orders(
            admin_id=admin_id,
            low_stock_threshold=low_stock_threshold,
            target_stock=target_stock
        )
        
        if pos is not None:
            return jsonify({
                'success': True,
                'message': message,
                'data': pos
            }), 201
        else:
            return jsonify({
                'success': False,
                'message': message,
                'error_code': 'GENERATION_FAILED'
            }), 400
    
    @staticmethod
    @jwt_required()
    def get_purchase_order_statistics():
        """
        GET /api/purchase-orders/statistics
        Get purchase order statistics (Admin only)
        """
        claims = get_jwt()
        role = claims.get('role', 'customer')
        
        if role != 'admin':
            return jsonify({
                'success': False,
                'message': 'Admin access required',
                'error_code': 'FORBIDDEN'
            }), 403
        
        stats = PurchaseOrderService.get_purchase_order_statistics()
        
        return jsonify({
            'success': True,
            'data': stats
        }), 200
