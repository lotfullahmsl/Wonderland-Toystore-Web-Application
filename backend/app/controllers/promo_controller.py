"""
Promo Code Controller - Handle HTTP requests for promotional codes
"""
from flask import request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity, get_jwt
from app.services.promo_service import PromoService

class PromoController:
    """Controller for promo code endpoints"""
    
    @staticmethod
    @jwt_required()
    def create_promo_code():
        """
        POST /api/promo-codes
        Create new promo code (Admin only)
        """
        # Check admin role
        claims = get_jwt()
        if claims.get('role') != 'admin':
            return jsonify({
                'success': False,
                'message': 'Admin access required',
                'error_code': 'FORBIDDEN'
            }), 403
        
        data = request.get_json()
        
        # Validate required fields
        required_fields = ['code', 'discount_percentage', 'expiry_date']
        for field in required_fields:
            if field not in data:
                return jsonify({
                    'success': False,
                    'message': f'Missing required field: {field}',
                    'error_code': 'MISSING_FIELDS'
                }), 400
        
        promo_code, message = PromoService.create_promo_code(
            code=data['code'],
            discount_percentage=data['discount_percentage'],
            expiry_date=data['expiry_date'],
            max_uses=data.get('max_uses', 100),
            category_id=data.get('category_id'),
            description=data.get('description')
        )
        
        if promo_code:
            return jsonify({
                'success': True,
                'message': message,
                'data': promo_code.to_dict()
            }), 201
        else:
            return jsonify({
                'success': False,
                'message': message,
                'error_code': 'CREATE_PROMO_FAILED'
            }), 400
    
    @staticmethod
    def get_all_promo_codes():
        """
        GET /api/promo-codes?include_expired=false
        Get all promo codes (Public endpoint - no auth required)
        """
        include_expired = request.args.get('include_expired', 'false').lower() == 'true'
        promo_codes = PromoService.get_all_promo_codes(include_expired)
        
        return jsonify({
            'success': True,
            'data': promo_codes,
            'count': len(promo_codes)
        }), 200
    
    @staticmethod
    @jwt_required()
    def validate_promo_code():
        """
        POST /api/promo-codes/validate
        Validate promo code
        """
        data = request.get_json()
        
        if not data or not data.get('code'):
            return jsonify({
                'success': False,
                'message': 'Promo code is required',
                'error_code': 'MISSING_FIELDS'
            }), 400
        
        promo_code, message = PromoService.validate_promo_code(
            code=data['code'],
            cart_items=data.get('cart_items')
        )
        
        if promo_code:
            return jsonify({
                'success': True,
                'message': message,
                'data': promo_code.to_dict()
            }), 200
        else:
            return jsonify({
                'success': False,
                'message': message,
                'error_code': 'INVALID_PROMO_CODE'
            }), 400
    
    @staticmethod
    @jwt_required()
    def get_promo_stats(promo_id):
        """
        GET /api/promo-codes/<promo_id>/stats
        Get promo code statistics (Admin only)
        """
        # Check admin role
        claims = get_jwt()
        if claims.get('role') != 'admin':
            return jsonify({
                'success': False,
                'message': 'Admin access required',
                'error_code': 'FORBIDDEN'
            }), 403
        
        stats, message = PromoService.get_promo_stats(promo_id)
        
        if stats:
            return jsonify({
                'success': True,
                'data': stats
            }), 200
        else:
            return jsonify({
                'success': False,
                'message': message,
                'error_code': 'PROMO_NOT_FOUND'
            }), 404
    
    @staticmethod
    @jwt_required()
    def delete_promo_code(promo_id):
        """
        DELETE /api/promo-codes/<promo_id>
        Delete promo code (Admin only)
        """
        # Check admin role
        claims = get_jwt()
        if claims.get('role') != 'admin':
            return jsonify({
                'success': False,
                'message': 'Admin access required',
                'error_code': 'FORBIDDEN'
            }), 403
        
        success, message = PromoService.delete_promo_code(promo_id)
        
        if success:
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
