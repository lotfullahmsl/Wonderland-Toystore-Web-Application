"""
Authentication Controller - Handle HTTP requests for authentication
"""
from flask import request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.services.auth_service import AuthService

class AuthController:
    """Controller for authentication endpoints"""
    
    @staticmethod
    def register():
        """
        POST /api/auth/register
        Register a new user
        """
        data = request.get_json()
        
        # Validate required fields
        if not data or not data.get('email') or not data.get('password'):
            return jsonify({
                'success': False,
                'message': 'Email and password are required',
                'error_code': 'MISSING_FIELDS'
            }), 400
        
        email = data.get('email')
        password = data.get('password')
        name = data.get('name')
        address = data.get('address')
        role = data.get('role', 'customer')
        
        # Register user
        user, message = AuthService.register_user(email, password, name, address, role)
        
        if user:
            return jsonify({
                'success': True,
                'message': message,
                'data': user.to_dict()
            }), 201
        else:
            return jsonify({
                'success': False,
                'message': message,
                'error_code': 'REGISTRATION_FAILED'
            }), 400
    
    @staticmethod
    def login():
        """
        POST /api/auth/login
        Login user and return JWT token
        """
        data = request.get_json()
        
        # Validate required fields
        if not data or not data.get('email') or not data.get('password'):
            return jsonify({
                'success': False,
                'message': 'Email and password are required',
                'error_code': 'MISSING_FIELDS'
            }), 400
        
        email = data.get('email')
        password = data.get('password')
        
        # Authenticate user
        user, token, message = AuthService.login_user(email, password)
        
        if user and token:
            return jsonify({
                'success': True,
                'message': message,
                'data': {
                    'user': user.to_dict(),
                    'access_token': token
                }
            }), 200
        else:
            return jsonify({
                'success': False,
                'message': message,
                'error_code': 'LOGIN_FAILED'
            }), 401
    
    @staticmethod
    @jwt_required()
    def get_current_user():
        """
        GET /api/auth/me
        Get current user profile
        """
        user_id = int(get_jwt_identity())
        user = AuthService.get_user_by_id(user_id)
        
        if user:
            return jsonify({
                'success': True,
                'data': user.to_dict()
            }), 200
        else:
            return jsonify({
                'success': False,
                'message': 'User not found',
                'error_code': 'USER_NOT_FOUND'
            }), 404
    
    @staticmethod
    @jwt_required()
    def update_profile():
        """
        PUT /api/auth/profile
        Update user profile
        """
        user_id = int(get_jwt_identity())
        data = request.get_json()
        
        name = data.get('name')
        address = data.get('address')
        
        user, message = AuthService.update_profile(user_id, name, address)
        
        if user:
            return jsonify({
                'success': True,
                'message': message,
                'data': user.to_dict()
            }), 200
        else:
            return jsonify({
                'success': False,
                'message': message,
                'error_code': 'UPDATE_FAILED'
            }), 400
    
    @staticmethod
    @jwt_required()
    def change_password():
        """
        POST /api/auth/change-password
        Change user password
        """
        user_id = int(get_jwt_identity())
        data = request.get_json()
        
        # Validate required fields
        if not data or not data.get('current_password') or not data.get('new_password'):
            return jsonify({
                'success': False,
                'message': 'Current password and new password are required',
                'error_code': 'MISSING_FIELDS'
            }), 400
        
        current_password = data.get('current_password')
        new_password = data.get('new_password')
        
        success, message = AuthService.change_password(user_id, current_password, new_password)
        
        if success:
            return jsonify({
                'success': True,
                'message': message
            }), 200
        else:
            return jsonify({
                'success': False,
                'message': message,
                'error_code': 'PASSWORD_CHANGE_FAILED'
            }), 400
