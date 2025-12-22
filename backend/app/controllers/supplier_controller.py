"""
Supplier Controller - Handle HTTP requests for supplier management
"""
from flask import request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity, get_jwt
from app.services.supplier_service import SupplierService

class SupplierController:
    """Controller for supplier endpoints"""
    
    @staticmethod
    @jwt_required()
    def create_supplier():
        """
        POST /api/suppliers
        Create new supplier (Admin only)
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
        
        # Validate required fields
        required_fields = ['name', 'contact_person', 'email', 'phone', 'address']
        for field in required_fields:
            if not data or not data.get(field):
                return jsonify({
                    'success': False,
                    'message': f'{field} is required',
                    'error_code': 'MISSING_FIELDS'
                }), 400
        
        supplier, message = SupplierService.create_supplier(
            name=data['name'],
            contact_person=data['contact_person'],
            email=data['email'],
            phone=data['phone'],
            address=data['address']
        )
        
        if supplier:
            return jsonify({
                'success': True,
                'message': message,
                'data': supplier
            }), 201
        else:
            return jsonify({
                'success': False,
                'message': message,
                'error_code': 'CREATE_FAILED'
            }), 400
    
    @staticmethod
    @jwt_required()
    def get_all_suppliers():
        """
        GET /api/suppliers
        Get all suppliers with optional search and pagination (Admin only)
        """
        claims = get_jwt()
        role = claims.get('role', 'customer')
        
        if role != 'admin':
            return jsonify({
                'success': False,
                'message': 'Admin access required',
                'error_code': 'FORBIDDEN'
            }), 403
        
        search = request.args.get('search', None)
        page = int(request.args.get('page', 1))
        per_page = int(request.args.get('per_page', 10))
        
        result = SupplierService.get_all_suppliers(search, page, per_page)
        
        return jsonify({
            'success': True,
            'data': result
        }), 200
    
    @staticmethod
    @jwt_required()
    def get_supplier_by_id(supplier_id):
        """
        GET /api/suppliers/<supplier_id>
        Get supplier details (Admin only)
        """
        claims = get_jwt()
        role = claims.get('role', 'customer')
        
        if role != 'admin':
            return jsonify({
                'success': False,
                'message': 'Admin access required',
                'error_code': 'FORBIDDEN'
            }), 403
        
        supplier, message = SupplierService.get_supplier_by_id(supplier_id)
        
        if supplier:
            return jsonify({
                'success': True,
                'data': supplier
            }), 200
        else:
            return jsonify({
                'success': False,
                'message': message,
                'error_code': 'NOT_FOUND'
            }), 404
    
    @staticmethod
    @jwt_required()
    def update_supplier(supplier_id):
        """
        PUT /api/suppliers/<supplier_id>
        Update supplier (Admin only)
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
        
        supplier, message = SupplierService.update_supplier(
            supplier_id=supplier_id,
            name=data.get('name'),
            contact_person=data.get('contact_person'),
            email=data.get('email'),
            phone=data.get('phone'),
            address=data.get('address')
        )
        
        if supplier:
            return jsonify({
                'success': True,
                'message': message,
                'data': supplier
            }), 200
        else:
            return jsonify({
                'success': False,
                'message': message,
                'error_code': 'UPDATE_FAILED'
            }), 400
    
    @staticmethod
    @jwt_required()
    def delete_supplier(supplier_id):
        """
        DELETE /api/suppliers/<supplier_id>
        Delete supplier (Admin only)
        """
        claims = get_jwt()
        role = claims.get('role', 'customer')
        
        if role != 'admin':
            return jsonify({
                'success': False,
                'message': 'Admin access required',
                'error_code': 'FORBIDDEN'
            }), 403
        
        result, message = SupplierService.delete_supplier(supplier_id)
        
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
    def get_supplier_purchase_orders(supplier_id):
        """
        GET /api/suppliers/<supplier_id>/purchase-orders
        Get all purchase orders for a supplier (Admin only)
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
        
        orders, message = SupplierService.get_supplier_purchase_orders(supplier_id, status)
        
        if orders is not None:
            return jsonify({
                'success': True,
                'data': orders
            }), 200
        else:
            return jsonify({
                'success': False,
                'message': message,
                'error_code': 'NOT_FOUND'
            }), 404
    
    @staticmethod
    @jwt_required()
    def get_cost_comparison(toy_id):
        """
        GET /api/suppliers/cost-comparison/<toy_id>
        Compare supplier costs for a specific toy (Admin only)
        """
        claims = get_jwt()
        role = claims.get('role', 'customer')
        
        if role != 'admin':
            return jsonify({
                'success': False,
                'message': 'Admin access required',
                'error_code': 'FORBIDDEN'
            }), 403
        
        comparison, message = SupplierService.get_cost_comparison(toy_id)
        
        if comparison:
            return jsonify({
                'success': True,
                'data': comparison
            }), 200
        else:
            return jsonify({
                'success': False,
                'message': message,
                'error_code': 'NOT_FOUND'
            }), 404
