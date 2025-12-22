"""
Inventory Controller - Handle HTTP requests for inventory management
"""
from flask import request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity, get_jwt
from app.services.inventory_service import InventoryService
from app.utils.decorators import admin_required

class InventoryController:
    """Controller for inventory endpoints"""
    
    @staticmethod
    @jwt_required()
    def get_all_toys():
        """
        GET /api/inventory
        Get all toys with filters and pagination
        """
        # Get query parameters
        page = request.args.get('page', 1, type=int)
        per_page = request.args.get('per_page', 10, type=int)
        category_id = request.args.get('category_id', type=int)
        min_price = request.args.get('min_price', type=float)
        max_price = request.args.get('max_price', type=float)
        search = request.args.get('search', type=str)
        sort_by = request.args.get('sort_by', 'name', type=str)
        
        toys, total, pages = InventoryService.get_all_toys(
            page=page,
            per_page=per_page,
            category_id=category_id,
            min_price=min_price,
            max_price=max_price,
            search=search,
            sort_by=sort_by
        )
        
        return jsonify({
            'success': True,
            'data': {
                'toys': [toy.to_dict() for toy in toys],
                'pagination': {
                    'page': page,
                    'per_page': per_page,
                    'total': total,
                    'pages': pages
                }
            }
        }), 200
    
    @staticmethod
    @jwt_required()
    def get_toy_by_id(toy_id):
        """
        GET /api/inventory/<toy_id>
        Get toy by ID
        """
        toy = InventoryService.get_toy_by_id(toy_id)
        
        if toy:
            return jsonify({
                'success': True,
                'data': toy.to_dict()
            }), 200
        else:
            return jsonify({
                'success': False,
                'message': 'Toy not found',
                'error_code': 'TOY_NOT_FOUND'
            }), 404
    
    @staticmethod
    @jwt_required()
    def add_toy():
        """
        POST /api/inventory
        Add new toy (Admin only)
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
        required_fields = ['name', 'category_id', 'price', 'stock']
        for field in required_fields:
            if field not in data:
                return jsonify({
                    'success': False,
                    'message': f'Missing required field: {field}',
                    'error_code': 'MISSING_FIELDS'
                }), 400
        
        toy, message = InventoryService.add_toy(
            name=data['name'],
            category_id=data['category_id'],
            price=data['price'],
            stock=data['stock'],
            attributes=data.get('attributes'),
            image_url=data.get('image_url'),
            preferred_supplier_id=data.get('preferred_supplier_id')
        )
        
        if toy:
            return jsonify({
                'success': True,
                'message': message,
                'data': toy.to_dict()
            }), 201
        else:
            return jsonify({
                'success': False,
                'message': message,
                'error_code': 'ADD_TOY_FAILED'
            }), 400
    
    @staticmethod
    @jwt_required()
    def update_toy(toy_id):
        """
        PUT /api/inventory/<toy_id>
        Update toy (Admin only)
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
        
        toy, message = InventoryService.update_toy(
            toy_id=toy_id,
            name=data.get('name'),
            price=data.get('price'),
            stock=data.get('stock'),
            attributes=data.get('attributes'),
            image_url=data.get('image_url'),
            preferred_supplier_id=data.get('preferred_supplier_id')
        )
        
        if toy:
            return jsonify({
                'success': True,
                'message': message,
                'data': toy.to_dict()
            }), 200
        else:
            return jsonify({
                'success': False,
                'message': message,
                'error_code': 'UPDATE_TOY_FAILED'
            }), 400
    
    @staticmethod
    @jwt_required()
    def delete_toy(toy_id):
        """
        DELETE /api/inventory/<toy_id>
        Delete toy (Admin only)
        """
        # Check admin role
        claims = get_jwt()
        if claims.get('role') != 'admin':
            return jsonify({
                'success': False,
                'message': 'Admin access required',
                'error_code': 'FORBIDDEN'
            }), 403
        
        success, message = InventoryService.delete_toy(toy_id)
        
        if success:
            return jsonify({
                'success': True,
                'message': message
            }), 200
        else:
            return jsonify({
                'success': False,
                'message': message,
                'error_code': 'DELETE_TOY_FAILED'
            }), 400
    
    @staticmethod
    @jwt_required()
    def get_categories():
        """
        GET /api/inventory/categories
        Get all categories
        """
        categories = InventoryService.get_all_categories()
        
        return jsonify({
            'success': True,
            'data': [cat.to_dict() for cat in categories]
        }), 200
    
    @staticmethod
    @jwt_required()
    def create_category():
        """
        POST /api/inventory/categories
        Create new category (Admin only)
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
        
        if not data or not data.get('name'):
            return jsonify({
                'success': False,
                'message': 'Category name is required',
                'error_code': 'MISSING_FIELDS'
            }), 400
        
        category, message = InventoryService.create_category(
            name=data['name'],
            description=data.get('description')
        )
        
        if category:
            return jsonify({
                'success': True,
                'message': message,
                'data': category.to_dict()
            }), 201
        else:
            return jsonify({
                'success': False,
                'message': message,
                'error_code': 'CREATE_CATEGORY_FAILED'
            }), 400
    
    @staticmethod
    @jwt_required()
    def get_low_stock():
        """
        GET /api/inventory/low-stock
        Get toys with low stock (Admin only)
        """
        # Check admin role
        claims = get_jwt()
        if claims.get('role') != 'admin':
            return jsonify({
                'success': False,
                'message': 'Admin access required',
                'error_code': 'FORBIDDEN'
            }), 403
        
        threshold = request.args.get('threshold', 10, type=int)
        low_stock_toys = InventoryService.get_low_stock_toys(threshold)
        
        return jsonify({
            'success': True,
            'data': [toy.to_dict() for toy in low_stock_toys],
            'count': len(low_stock_toys)
        }), 200

    @staticmethod
    @jwt_required()
    def import_from_csv():
        """
        POST /api/inventory/import-csv
        Import products from CSV file (Admin only)
        """
        # Check admin role
        claims = get_jwt()
        if claims.get('role') != 'admin':
            return jsonify({
                'success': False,
                'message': 'Admin access required',
                'error_code': 'FORBIDDEN'
            }), 403
        
        # Check if file is present
        if 'file' not in request.files:
            return jsonify({
                'success': False,
                'message': 'No file provided',
                'error_code': 'NO_FILE'
            }), 400
        
        file = request.files['file']
        
        # Check if file is selected
        if file.filename == '':
            return jsonify({
                'success': False,
                'message': 'No file selected',
                'error_code': 'NO_FILE'
            }), 400
        
        # Check file extension
        if not file.filename.endswith('.csv'):
            return jsonify({
                'success': False,
                'message': 'Only CSV files are allowed',
                'error_code': 'INVALID_FILE_TYPE'
            }), 400
        
        try:
            # Import products from CSV
            result = InventoryService.import_from_csv(file)
            
            return jsonify({
                'success': True,
                'message': f'Successfully imported {result["imported"]} products',
                'data': result
            }), 200
            
        except Exception as e:
            return jsonify({
                'success': False,
                'message': f'Import failed: {str(e)}',
                'error_code': 'IMPORT_FAILED'
            }), 500
