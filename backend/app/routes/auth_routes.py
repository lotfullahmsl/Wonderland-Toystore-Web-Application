"""
Authentication Routes - Define API endpoints for authentication
"""
from flask import Blueprint
from app.controllers.auth_controller import AuthController

# Create blueprint
bp = Blueprint('auth', __name__, url_prefix='/api/auth')

# Register routes
bp.route('/register', methods=['POST'])(AuthController.register)
bp.route('/login', methods=['POST'])(AuthController.login)
bp.route('/me', methods=['GET'])(AuthController.get_current_user)
bp.route('/profile', methods=['PUT'])(AuthController.update_profile)
bp.route('/change-password', methods=['POST'])(AuthController.change_password)
