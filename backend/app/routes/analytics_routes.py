"""
Analytics Routes - Define analytics and reporting endpoints
"""
from flask import Blueprint
from app.controllers.analytics_controller import AnalyticsController

analytics_bp = Blueprint('analytics', __name__, url_prefix='/api/analytics')

# Dashboard statistics
analytics_bp.route('/dashboard', methods=['GET'])(AnalyticsController.get_dashboard_stats)

# Sales analytics
analytics_bp.route('/sales-by-category', methods=['GET'])(AnalyticsController.get_sales_by_category)
analytics_bp.route('/top-products', methods=['GET'])(AnalyticsController.get_top_selling_products)
analytics_bp.route('/sales-trend', methods=['GET'])(AnalyticsController.get_sales_trend)
analytics_bp.route('/sales-report', methods=['GET'])(AnalyticsController.get_sales_report)

# Inventory analytics
analytics_bp.route('/inventory-by-category', methods=['GET'])(AnalyticsController.get_inventory_by_category)
analytics_bp.route('/low-stock', methods=['GET'])(AnalyticsController.get_low_stock_items)

# Orders
analytics_bp.route('/recent-orders', methods=['GET'])(AnalyticsController.get_recent_orders)
