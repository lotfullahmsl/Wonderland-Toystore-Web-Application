"""
Product Controller - Handle public product browsing (no auth required)
"""
from flask import request, jsonify
from app.services.inventory_service import InventoryService

class ProductController:
    """Controller for public product endpoints"""
    
    @staticmethod
    def get_all_products():
        """
        GET /api/products
        Get all products with filters and pagination (PUBLIC - no auth required)
        Query params: page, limit, search, category, minPrice, maxPrice, sort
        """
        # Get query parameters (matching frontend expectations)
        page = request.args.get('page', 1, type=int)
        limit = request.args.get('limit', 12, type=int)
        search = request.args.get('search', type=str)
        category = request.args.get('category', type=str)  # Can be comma-separated IDs
        min_price = request.args.get('minPrice', type=float)
        max_price = request.args.get('maxPrice', type=float)
        sort = request.args.get('sort', 'popularity', type=str)
        featured = request.args.get('featured', type=str)
        
        # Convert category string to int if single value
        category_id = None
        if category:
            try:
                # If comma-separated, take first one for now
                category_id = int(category.split(',')[0])
            except ValueError:
                pass
        
        # Map frontend sort values to backend
        sort_map = {
            'popularity': 'name',  # Default sort
            'price-low': 'price_asc',
            'price-high': 'price_desc',
            'newest': 'created_at',
            'rating': 'name'  # Fallback to name for now
        }
        sort_by = sort_map.get(sort, 'name')
        
        toys, total, pages = InventoryService.get_all_toys(
            page=page,
            per_page=limit,
            category_id=category_id,
            min_price=min_price,
            max_price=max_price,
            search=search,
            sort_by=sort_by
        )
        
        return jsonify({
            'success': True,
            'products': [toy.to_dict() for toy in toys],
            'total': total,
            'pages': pages,
            'page': page,
            'limit': limit
        }), 200
    
    @staticmethod
    def get_product_by_id(toy_id):
        """
        GET /api/products/<toy_id>
        Get single product by ID (PUBLIC - no auth required)
        """
        toy = InventoryService.get_toy_by_id(toy_id)
        
        if toy:
            return jsonify({
                'success': True,
                'product': toy.to_dict()
            }), 200
        else:
            return jsonify({
                'success': False,
                'message': 'Product not found',
                'error_code': 'PRODUCT_NOT_FOUND'
            }), 404
    
    @staticmethod
    def get_categories():
        """
        GET /api/categories
        Get all categories (PUBLIC - no auth required)
        """
        categories = InventoryService.get_all_categories()
        
        return jsonify({
            'success': True,
            'categories': [cat.to_dict() for cat in categories]
        }), 200
