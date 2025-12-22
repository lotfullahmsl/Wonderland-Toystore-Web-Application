"""
Cart Controller - Handle HTTP requests for cart management
"""
from flask import request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.services.cart_service import CartService

class CartController:
    """Controller for cart endpoints"""
    
    @staticmethod
    @jwt_required()
    def get_cart():
        """
        GET /api/cart
        Get user's cart
        """
        user_id = int(get_jwt_identity())
        cart = CartService.get_user_cart(user_id)
        
        return jsonify({
            'success': True,
            'data': cart
        }), 200
    
    @staticmethod
    @jwt_required()
    def add_to_cart():
        """
        POST /api/cart/add
        Add item to cart
        """
        user_id = int(get_jwt_identity())
        data = request.get_json()
        
        # Validate required fields
        if not data or not data.get('toy_id'):
            return jsonify({
                'success': False,
                'message': 'Toy ID is required',
                'error_code': 'MISSING_FIELDS'
            }), 400
        
        toy_id = data['toy_id']
        quantity = data.get('quantity', 1)
        
        cart, message = CartService.add_to_cart(user_id, toy_id, quantity)
        
        if cart:
            return jsonify({
                'success': True,
                'message': message,
                'data': cart
            }), 200
        else:
            return jsonify({
                'success': False,
                'message': message,
                'error_code': 'ADD_TO_CART_FAILED'
            }), 400
    
    @staticmethod
    @jwt_required()
    def update_cart_item(cart_id):
        """
        PUT /api/cart/<cart_id>
        Update cart item quantity
        """
        user_id = int(get_jwt_identity())
        data = request.get_json()
        
        if not data or 'quantity' not in data:
            return jsonify({
                'success': False,
                'message': 'Quantity is required',
                'error_code': 'MISSING_FIELDS'
            }), 400
        
        cart, message = CartService.update_cart_item(
            user_id,
            cart_id,
            data['quantity']
        )
        
        if cart:
            return jsonify({
                'success': True,
                'message': message,
                'data': cart
            }), 200
        else:
            return jsonify({
                'success': False,
                'message': message,
                'error_code': 'UPDATE_CART_FAILED'
            }), 400
    
    @staticmethod
    @jwt_required()
    def remove_from_cart(cart_id):
        """
        DELETE /api/cart/<cart_id>
        Remove item from cart
        """
        user_id = int(get_jwt_identity())
        
        cart, message = CartService.remove_from_cart(user_id, cart_id)
        
        if cart:
            return jsonify({
                'success': True,
                'message': message,
                'data': cart
            }), 200
        else:
            return jsonify({
                'success': False,
                'message': message,
                'error_code': 'REMOVE_FROM_CART_FAILED'
            }), 400

    @staticmethod
    @jwt_required()
    def clear_cart():
        """
        DELETE /api/cart/clear
        Clear all items from user's cart
        """
        user_id = int(get_jwt_identity())
        
        success, message = CartService.clear_cart(user_id)
        
        if success:
            return jsonify({
                'success': True,
                'message': message
            }), 200
        else:
            return jsonify({
                'success': False,
                'message': message,
                'error_code': 'CLEAR_CART_FAILED'
            }), 400
