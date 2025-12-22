"""
Order Controller - Handle HTTP requests for order management
"""
from flask import request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity, get_jwt
from app.services.order_service import OrderService

class OrderController:
    """Controller for order endpoints"""
    
    @staticmethod
    @jwt_required()
    def checkout():
        """
        POST /api/orders/checkout
        Process checkout and create order
        """
        user_id = int(get_jwt_identity())
        data = request.get_json()
        
        # Validate required fields
        if not data or not data.get('shipping_address'):
            return jsonify({
                'success': False,
                'message': 'Shipping address is required',
                'error_code': 'MISSING_FIELDS'
            }), 400
        
        shipping_address = data['shipping_address']
        total_amount = data.get('total_amount')
        promo_code_used = data.get('promo_code_used')
        subtotal = data.get('subtotal')
        promo_discount = data.get('promo_discount')
        loyalty_discount = data.get('loyalty_discount')
        
        # Pass complete order data to service
        order, message = OrderService.process_checkout(
            user_id, 
            shipping_address, 
            total_amount, 
            promo_code_used,
            subtotal,
            promo_discount,
            loyalty_discount
        )
        
        if order:
            return jsonify({
                'success': True,
                'message': message,
                'data': order
            }), 201
        else:
            return jsonify({
                'success': False,
                'message': message,
                'error_code': 'CHECKOUT_FAILED'
            }), 400
    
    @staticmethod
    @jwt_required()
    def get_user_orders():
        """
        GET /api/orders
        Get user's order history
        """
        user_id = int(get_jwt_identity())
        orders = OrderService.get_user_orders(user_id)
        
        return jsonify({
            'success': True,
            'data': orders,
            'count': len(orders)
        }), 200
    
    @staticmethod
    @jwt_required()
    def get_order_details(order_id):
        """
        GET /api/orders/<order_id>
        Get single order details
        """
        user_id = int(get_jwt_identity())
        claims = get_jwt()
        role = claims.get('role', 'customer')
        
        # Admin can view any order, customer only their own
        if role == 'admin':
            order, message = OrderService.get_order_by_id(order_id)
        else:
            order, message = OrderService.get_order_by_id(order_id, user_id)
        
        if order:
            return jsonify({
                'success': True,
                'data': order
            }), 200
        else:
            return jsonify({
                'success': False,
                'message': message,
                'error_code': 'ORDER_NOT_FOUND'
            }), 404
    
    @staticmethod
    @jwt_required()
    def update_order_status(order_id):
        """
        PUT /api/orders/<order_id>/status
        Update order status (Admin only)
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
        
        if not data or not data.get('status'):
            return jsonify({
                'success': False,
                'message': 'Status is required',
                'error_code': 'MISSING_FIELDS'
            }), 400
        
        order, message = OrderService.update_order_status(order_id, data['status'])
        
        if order:
            return jsonify({
                'success': True,
                'message': message,
                'data': order
            }), 200
        else:
            return jsonify({
                'success': False,
                'message': message,
                'error_code': 'UPDATE_FAILED'
            }), 400
    
    @staticmethod
    @jwt_required()
    def get_all_orders():
        """
        GET /api/orders/all
        Get all orders (Admin only)
        """
        claims = get_jwt()
        role = claims.get('role', 'customer')
        
        if role != 'admin':
            return jsonify({
                'success': False,
                'message': 'Admin access required',
                'error_code': 'FORBIDDEN'
            }), 403
        
        status = request.args.get('status')
        orders = OrderService.get_all_orders(status)
        
        return jsonify({
            'success': True,
            'data': orders,
            'count': len(orders)
        }), 200
