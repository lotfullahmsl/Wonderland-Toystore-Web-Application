"""
Custom Decorators for Authorization and Validation
"""
from functools import wraps
from flask import jsonify
from flask_jwt_extended import get_jwt, verify_jwt_in_request

def admin_required():
    """
    Decorator to require admin role
    FR3.3: Role-Based Access Control
    """
    def wrapper(fn):
        @wraps(fn)
        def decorator(*args, **kwargs):
            verify_jwt_in_request()
            claims = get_jwt()
            if claims.get('role') != 'admin':
                return jsonify({
                    'success': False,
                    'message': 'Admin access required',
                    'error_code': 'FORBIDDEN'
                }), 403
            return fn(*args, **kwargs)
        return decorator
    return wrapper

def customer_required():
    """
    Decorator to require customer role
    """
    def wrapper(fn):
        @wraps(fn)
        def decorator(*args, **kwargs):
            verify_jwt_in_request()
            claims = get_jwt()
            if claims.get('role') != 'customer':
                return jsonify({
                    'success': False,
                    'message': 'Customer access required',
                    'error_code': 'FORBIDDEN'
                }), 403
            return fn(*args, **kwargs)
        return decorator
    return wrapper
