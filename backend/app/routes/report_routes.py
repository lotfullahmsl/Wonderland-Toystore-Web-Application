"""
Report Routes - Define reporting and analytics endpoints
"""
from flask import Blueprint
from app.controllers.report_controller import ReportController

# Create blueprint
bp = Blueprint('reports', __name__, url_prefix='/api/reports')

# Define routes
bp.route('/sales', methods=['GET'])(ReportController.generate_sales_report)
bp.route('/low-stock', methods=['GET'])(ReportController.get_low_stock)
bp.route('/inventory', methods=['GET'])(ReportController.generate_inventory_report)
bp.route('/trends', methods=['GET'])(ReportController.get_sales_trends)
bp.route('/<int:report_id>/export', methods=['GET'])(ReportController.export_report_csv)
bp.route('', methods=['GET'])(ReportController.get_all_reports)
