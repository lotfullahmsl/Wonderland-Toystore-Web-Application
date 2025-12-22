"""
Analytics Controller - Handle analytics and reporting endpoints
"""
from flask import request, jsonify
from flask_jwt_extended import jwt_required, get_jwt
from app.services.analytics_service import AnalyticsService
from datetime import datetime

class AnalyticsController:
    """Controller for analytics endpoints"""
    
    @staticmethod
    @jwt_required()
    def get_dashboard_stats():
        """
        GET /api/analytics/dashboard
        Get dashboard statistics (Admin only)
        """
        # Check admin role
        claims = get_jwt()
        if claims.get('role') != 'admin':
            return jsonify({
                'success': False,
                'message': 'Admin access required',
                'error_code': 'FORBIDDEN'
            }), 403
        
        stats = AnalyticsService.get_dashboard_stats()
        
        if isinstance(stats, tuple):
            return jsonify({
                'success': False,
                'message': stats[1],
                'error_code': 'STATS_FETCH_FAILED'
            }), 400
        
        return jsonify({
            'success': True,
            'data': stats
        }), 200
    
    @staticmethod
    @jwt_required()
    def get_sales_by_category():
        """
        GET /api/analytics/sales-by-category
        Get sales breakdown by category (Admin only)
        """
        # Check admin role
        claims = get_jwt()
        if claims.get('role') != 'admin':
            return jsonify({
                'success': False,
                'message': 'Admin access required',
                'error_code': 'FORBIDDEN'
            }), 403
        
        result = AnalyticsService.get_sales_by_category()
        
        if isinstance(result, tuple):
            return jsonify({
                'success': False,
                'message': result[1],
                'error_code': 'FETCH_FAILED'
            }), 400
        
        return jsonify({
            'success': True,
            'data': result
        }), 200
    
    @staticmethod
    @jwt_required()
    def get_top_selling_products():
        """
        GET /api/analytics/top-products
        Get top selling products (Admin only)
        Query params: limit (default 10)
        """
        # Check admin role
        claims = get_jwt()
        if claims.get('role') != 'admin':
            return jsonify({
                'success': False,
                'message': 'Admin access required',
                'error_code': 'FORBIDDEN'
            }), 403
        
        limit = request.args.get('limit', 10, type=int)
        result = AnalyticsService.get_top_selling_products(limit)
        
        if isinstance(result, tuple):
            return jsonify({
                'success': False,
                'message': result[1],
                'error_code': 'FETCH_FAILED'
            }), 400
        
        return jsonify({
            'success': True,
            'data': result
        }), 200
    
    @staticmethod
    @jwt_required()
    def get_recent_orders():
        """
        GET /api/analytics/recent-orders
        Get recent orders (Admin only)
        Query params: limit (default 10)
        """
        # Check admin role
        claims = get_jwt()
        if claims.get('role') != 'admin':
            return jsonify({
                'success': False,
                'message': 'Admin access required',
                'error_code': 'FORBIDDEN'
            }), 403
        
        limit = request.args.get('limit', 10, type=int)
        result = AnalyticsService.get_recent_orders(limit)
        
        if isinstance(result, tuple):
            return jsonify({
                'success': False,
                'message': result[1],
                'error_code': 'FETCH_FAILED'
            }), 400
        
        return jsonify({
            'success': True,
            'data': result
        }), 200
    
    @staticmethod
    @jwt_required()
    def get_low_stock_items():
        """
        GET /api/analytics/low-stock
        Get low stock items (Admin only)
        """
        # Check admin role
        claims = get_jwt()
        if claims.get('role') != 'admin':
            return jsonify({
                'success': False,
                'message': 'Admin access required',
                'error_code': 'FORBIDDEN'
            }), 403
        
        result = AnalyticsService.get_low_stock_items()
        
        if isinstance(result, tuple):
            return jsonify({
                'success': False,
                'message': result[1],
                'error_code': 'FETCH_FAILED'
            }), 400
        
        return jsonify({
            'success': True,
            'data': result
        }), 200
    
    @staticmethod
    @jwt_required()
    def get_sales_trend():
        """
        GET /api/analytics/sales-trend
        Get sales trend data (Admin only)
        Query params: days (default 30)
        """
        # Check admin role
        claims = get_jwt()
        if claims.get('role') != 'admin':
            return jsonify({
                'success': False,
                'message': 'Admin access required',
                'error_code': 'FORBIDDEN'
            }), 403
        
        days = request.args.get('days', 30, type=int)
        result = AnalyticsService.get_sales_trend(days)
        
        if isinstance(result, tuple):
            return jsonify({
                'success': False,
                'message': result[1],
                'error_code': 'FETCH_FAILED'
            }), 400
        
        return jsonify({
            'success': True,
            'data': result
        }), 200
    
    @staticmethod
    @jwt_required()
    def get_inventory_by_category():
        """
        GET /api/analytics/inventory-by-category
        Get inventory distribution by category (Admin only)
        """
        # Check admin role
        claims = get_jwt()
        if claims.get('role') != 'admin':
            return jsonify({
                'success': False,
                'message': 'Admin access required',
                'error_code': 'FORBIDDEN'
            }), 403
        
        result = AnalyticsService.get_inventory_by_category()
        
        if isinstance(result, tuple):
            return jsonify({
                'success': False,
                'message': result[1],
                'error_code': 'FETCH_FAILED'
            }), 400
        
        return jsonify({
            'success': True,
            'data': result
        }), 200
    
    @staticmethod
    @jwt_required()
    def get_sales_report():
        """
        GET /api/analytics/sales-report
        Generate sales report (Admin only)
        Query params: start_date, end_date (YYYY-MM-DD format)
        """
        # Check admin role
        claims = get_jwt()
        if claims.get('role') != 'admin':
            return jsonify({
                'success': False,
                'message': 'Admin access required',
                'error_code': 'FORBIDDEN'
            }), 403
        
        start_date = request.args.get('start_date')
        end_date = request.args.get('end_date')
        
        result = AnalyticsService.get_sales_report(start_date, end_date)
        
        if isinstance(result, tuple):
            return jsonify({
                'success': False,
                'message': result[1],
                'error_code': 'REPORT_GENERATION_FAILED'
            }), 400
        
        return jsonify({
            'success': True,
            'data': result
        }), 200
