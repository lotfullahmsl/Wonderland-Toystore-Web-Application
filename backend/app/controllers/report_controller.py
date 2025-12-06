"""
Report Controller - Handle HTTP requests for reporting and analytics
"""
from flask import request, jsonify, Response
from flask_jwt_extended import jwt_required, get_jwt_identity, get_jwt
from app.services.report_service import ReportService

class ReportController:
    """Controller for report endpoints"""
    
    @staticmethod
    @jwt_required()
    def generate_sales_report():
        """
        GET /api/reports/sales?start_date=YYYY-MM-DD&end_date=YYYY-MM-DD
        Generate sales report for date range (Admin only)
        """
        # Check admin role
        claims = get_jwt()
        if claims.get('role') != 'admin':
            return jsonify({
                'success': False,
                'message': 'Admin access required',
                'error_code': 'FORBIDDEN'
            }), 403
        
        admin_id = int(get_jwt_identity())
        
        # Get date range from query parameters
        start_date = request.args.get('start_date')
        end_date = request.args.get('end_date')
        
        if not start_date or not end_date:
            return jsonify({
                'success': False,
                'message': 'start_date and end_date are required',
                'error_code': 'MISSING_PARAMETERS'
            }), 400
        
        report, message = ReportService.generate_sales_report(admin_id, start_date, end_date)
        
        if report:
            return jsonify({
                'success': True,
                'message': message,
                'data': report.to_dict()
            }), 201
        else:
            return jsonify({
                'success': False,
                'message': message,
                'error_code': 'REPORT_GENERATION_FAILED'
            }), 400
    
    @staticmethod
    @jwt_required()
    def get_low_stock():
        """
        GET /api/reports/low-stock?threshold=10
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
        
        threshold = request.args.get('threshold', 10, type=int)
        low_stock_items = ReportService.get_low_stock_items(threshold)
        
        return jsonify({
            'success': True,
            'data': low_stock_items,
            'count': len(low_stock_items)
        }), 200
    
    @staticmethod
    @jwt_required()
    def generate_inventory_report():
        """
        GET /api/reports/inventory
        Generate inventory summary report (Admin only)
        """
        # Check admin role
        claims = get_jwt()
        if claims.get('role') != 'admin':
            return jsonify({
                'success': False,
                'message': 'Admin access required',
                'error_code': 'FORBIDDEN'
            }), 403
        
        admin_id = int(get_jwt_identity())
        
        report, message = ReportService.generate_inventory_report(admin_id)
        
        if report:
            return jsonify({
                'success': True,
                'message': message,
                'data': report.to_dict()
            }), 201
        else:
            return jsonify({
                'success': False,
                'message': message,
                'error_code': 'REPORT_GENERATION_FAILED'
            }), 400
    
    @staticmethod
    @jwt_required()
    def get_sales_trends():
        """
        GET /api/reports/trends?days=30
        Get sales trends (Admin only)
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
        trends = ReportService.get_sales_trends(days)
        
        return jsonify({
            'success': True,
            'data': trends
        }), 200
    
    @staticmethod
    @jwt_required()
    def export_report_csv(report_id):
        """
        GET /api/reports/<report_id>/export
        Export report as CSV (Admin only)
        """
        # Check admin role
        claims = get_jwt()
        if claims.get('role') != 'admin':
            return jsonify({
                'success': False,
                'message': 'Admin access required',
                'error_code': 'FORBIDDEN'
            }), 403
        
        csv_content, message = ReportService.export_report_csv(report_id)
        
        if csv_content:
            return Response(
                csv_content,
                mimetype='text/csv',
                headers={'Content-Disposition': f'attachment; filename=report_{report_id}.csv'}
            )
        else:
            return jsonify({
                'success': False,
                'message': message,
                'error_code': 'EXPORT_FAILED'
            }), 400
    
    @staticmethod
    @jwt_required()
    def get_all_reports():
        """
        GET /api/reports?type=sales
        Get all reports (Admin only)
        """
        # Check admin role
        claims = get_jwt()
        if claims.get('role') != 'admin':
            return jsonify({
                'success': False,
                'message': 'Admin access required',
                'error_code': 'FORBIDDEN'
            }), 403
        
        report_type = request.args.get('type')
        reports = ReportService.get_all_reports(report_type=report_type)
        
        return jsonify({
            'success': True,
            'data': reports,
            'count': len(reports)
        }), 200
