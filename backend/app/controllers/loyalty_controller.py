"""
Loyalty Controller - Handle HTTP requests for loyalty program
"""
from flask import request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.services.loyalty_service import LoyaltyService

class LoyaltyController:
    """Controller for loyalty program endpoints"""
    
    @staticmethod
    @jwt_required()
    def get_loyalty_points():
        """
        GET /api/loyalty/points
        Get user's loyalty account
        """
        user_id = int(get_jwt_identity())
        loyalty_account = LoyaltyService.get_loyalty_account(user_id)
        
        return jsonify({
            'success': True,
            'data': loyalty_account.to_dict()
        }), 200
    
    @staticmethod
    @jwt_required()
    def redeem_points():
        """
        POST /api/loyalty/redeem
        Redeem points for discount
        """
        user_id = int(get_jwt_identity())
        data = request.get_json()
        
        if not data or 'points' not in data:
            return jsonify({
                'success': False,
                'message': 'Points to redeem is required',
                'error_code': 'MISSING_FIELDS'
            }), 400
        
        loyalty_account, discount_amount, message = LoyaltyService.redeem_points(
            user_id,
            data['points']
        )
        
        if loyalty_account:
            return jsonify({
                'success': True,
                'message': message,
                'data': {
                    'loyalty_account': loyalty_account.to_dict(),
                    'discount_amount': discount_amount
                }
            }), 200
        else:
            return jsonify({
                'success': False,
                'message': message,
                'error_code': 'REDEMPTION_FAILED'
            }), 400
    
    @staticmethod
    @jwt_required()
    def get_tier_benefits():
        """
        GET /api/loyalty/tiers
        Get tier information and benefits
        """
        tier_info = LoyaltyService.get_tier_benefits()
        
        return jsonify({
            'success': True,
            'data': tier_info
        }), 200
    
    @staticmethod
    @jwt_required()
    def calculate_tier_discount():
        """
        POST /api/loyalty/calculate-discount
        Calculate tier discount for cart total
        """
        user_id = int(get_jwt_identity())
        data = request.get_json()
        
        if not data or 'cart_total' not in data:
            return jsonify({
                'success': False,
                'message': 'Cart total is required',
                'error_code': 'MISSING_FIELDS'
            }), 400
        
        discount_amount, message = LoyaltyService.apply_tier_discount(
            user_id,
            data['cart_total']
        )
        
        return jsonify({
            'success': True,
            'data': {
                'discount_amount': discount_amount,
                'message': message
            }
        }), 200
