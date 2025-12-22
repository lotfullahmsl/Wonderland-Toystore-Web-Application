"""
Analytics Service - Business intelligence and reporting
Provides sales analytics, inventory insights, and dashboard statistics
"""
from app import db
from app.models.order import Order, OrderItem
from app.models.toy import Toy
from app.models.category import Category
from app.models.user import User
from app.models.purchase_order import PurchaseOrder
from sqlalchemy import func, and_, or_
from datetime import datetime, timedelta
import json

class AnalyticsService:
    """Service for analytics and reporting"""
    
    @staticmethod
    def get_dashboard_stats():
        """
        Get key statistics for admin dashboard
        Returns: Overview metrics for quick insights
        """
        try:
            # Today's date range
            today_start = datetime.utcnow().replace(hour=0, minute=0, second=0, microsecond=0)
            today_end = datetime.utcnow()
            
            # This week's date range
            week_start = today_start - timedelta(days=today_start.weekday())
            
            # This month's date range
            month_start = today_start.replace(day=1)
            
            # Total revenue (all time)
            total_revenue = db.session.query(func.sum(Order.total_amount)).filter(
                Order.status.in_(['pending', 'shipped', 'delivered'])
            ).scalar() or 0
            
            # Today's sales
            today_sales = db.session.query(func.sum(Order.total_amount)).filter(
                and_(
                    Order.created_at >= today_start,
                    Order.created_at <= today_end,
                    Order.status.in_(['pending', 'shipped', 'delivered'])
                )
            ).scalar() or 0
            
            # This week's revenue
            week_revenue = db.session.query(func.sum(Order.total_amount)).filter(
                and_(
                    Order.created_at >= week_start,
                    Order.status.in_(['pending', 'shipped', 'delivered'])
                )
            ).scalar() or 0
            
            # This month's revenue
            month_revenue = db.session.query(func.sum(Order.total_amount)).filter(
                and_(
                    Order.created_at >= month_start,
                    Order.status.in_(['pending', 'shipped', 'delivered'])
                )
            ).scalar() or 0
            
            # Total orders
            total_orders = Order.query.count()
            
            # Today's orders
            today_orders = Order.query.filter(
                and_(
                    Order.created_at >= today_start,
                    Order.created_at <= today_end
                )
            ).count()
            
            # Pending orders
            pending_orders = Order.query.filter_by(status='pending').count()
            
            # Total customers
            total_customers = User.query.filter_by(role='customer').count()
            
            # Total products
            total_products = Toy.query.count()
            
            # Low stock items (< 10)
            low_stock_count = Toy.query.filter(Toy.stock < 10).count()
            
            # Out of stock items
            out_of_stock_count = Toy.query.filter(Toy.stock == 0).count()
            
            # Total inventory value
            inventory_value = db.session.query(
                func.sum(Toy.price * Toy.stock)
            ).scalar() or 0
            
            # Pending purchase orders
            pending_pos = PurchaseOrder.query.filter_by(status='pending').count()
            
            return {
                'total_revenue': float(total_revenue),
                'total_orders': total_orders,
                'total_products': total_products,
                'total_customers': total_customers,
                'today_sales': float(today_sales),
                'today_orders': today_orders,
                'pending_orders': pending_orders,
                'low_stock': low_stock_count,
                'out_of_stock': out_of_stock_count,
                'inventory_value': float(inventory_value),
                'pending_pos': pending_pos,
                'week_revenue': float(week_revenue),
                'month_revenue': float(month_revenue)
            }
        except Exception as e:
            return None, f"Failed to get dashboard stats: {str(e)}"
    
    @staticmethod
    def get_sales_by_category():
        """
        Get sales breakdown by category for pie chart
        Returns: List of categories with sales data
        """
        try:
            # Query to get sales by category
            results = db.session.query(
                Category.name,
                func.sum(OrderItem.quantity).label('quantity_sold'),
                func.sum(OrderItem.quantity * OrderItem.price_at_purchase).label('revenue')
            ).join(
                Toy, Toy.category_id == Category.category_id
            ).join(
                OrderItem, OrderItem.toy_id == Toy.toy_id
            ).join(
                Order, Order.order_id == OrderItem.order_id
            ).filter(
                Order.status.in_(['pending', 'shipped', 'delivered'])
            ).group_by(
                Category.category_id, Category.name
            ).all()
            
            category_sales = []
            for name, quantity, revenue in results:
                category_sales.append({
                    'category_name': name,
                    'quantity_sold': int(quantity or 0),
                    'total_sales': float(revenue or 0)
                })
            
            return category_sales
        except Exception as e:
            return None, f"Failed to get sales by category: {str(e)}"
    
    @staticmethod
    def get_top_selling_products(limit=10):
        """
        Get top selling products
        Returns: List of best-selling toys
        """
        try:
            results = db.session.query(
                Toy.toy_id,
                Toy.name,
                Toy.price,
                Toy.stock,
                Category.name.label('category_name'),
                func.sum(OrderItem.quantity).label('quantity_sold'),
                func.sum(OrderItem.quantity * OrderItem.price_at_purchase).label('revenue')
            ).join(
                OrderItem, OrderItem.toy_id == Toy.toy_id
            ).join(
                Order, Order.order_id == OrderItem.order_id
            ).outerjoin(
                Category, Toy.category_id == Category.category_id
            ).filter(
                Order.status.in_(['pending', 'shipped', 'delivered'])
            ).group_by(
                Toy.toy_id, Toy.name, Toy.price, Toy.stock, Category.name
            ).order_by(
                func.sum(OrderItem.quantity).desc()
            ).limit(limit).all()
            
            top_products = []
            for toy_id, name, price, stock, category_name, quantity_sold, revenue in results:
                top_products.append({
                    'toy_id': toy_id,
                    'toy_name': name,
                    'price': float(price),
                    'stock': stock,
                    'category_name': category_name or 'Uncategorized',
                    'total_sold': int(quantity_sold or 0),
                    'total_revenue': float(revenue or 0)
                })
            
            return top_products
        except Exception as e:
            return None, f"Failed to get top selling products: {str(e)}"
    
    @staticmethod
    def get_recent_orders(limit=10):
        """
        Get recent orders for dashboard
        Returns: List of recent orders
        """
        try:
            orders = Order.query.order_by(Order.created_at.desc()).limit(limit).all()
            return [order.to_dict() for order in orders]
        except Exception as e:
            return None, f"Failed to get recent orders: {str(e)}"
    
    @staticmethod
    def get_low_stock_items():
        """
        Get items with low stock (< 10 units)
        Returns: List of low stock items
        """
        try:
            toys = Toy.query.filter(Toy.stock < 10).order_by(Toy.stock.asc()).all()
            return [toy.to_dict() for toy in toys]
        except Exception as e:
            return None, f"Failed to get low stock items: {str(e)}"
    
    @staticmethod
    def get_sales_trend(days=30):
        """
        Get daily sales trend for the last N days
        Returns: List of daily sales data for line chart
        """
        try:
            end_date = datetime.utcnow()
            start_date = end_date - timedelta(days=days)
            
            # Query daily sales
            results = db.session.query(
                func.date(Order.created_at).label('date'),
                func.count(Order.order_id).label('order_count'),
                func.sum(Order.total_amount).label('revenue')
            ).filter(
                and_(
                    Order.created_at >= start_date,
                    Order.created_at <= end_date,
                    Order.status.in_(['pending', 'shipped', 'delivered'])
                )
            ).group_by(
                func.date(Order.created_at)
            ).order_by(
                func.date(Order.created_at).asc()
            ).all()
            
            # Create a dictionary of all dates in range
            trend_data = []
            current_date = start_date.date()
            end_date_only = end_date.date()
            
            # Create a map of results
            results_map = {str(date): (count, revenue) for date, count, revenue in results}
            
            while current_date <= end_date_only:
                date_str = str(current_date)
                if date_str in results_map:
                    count, revenue = results_map[date_str]
                    trend_data.append({
                        'date': date_str,
                        'order_count': int(count or 0),
                        'total_sales': float(revenue or 0)
                    })
                else:
                    trend_data.append({
                        'date': date_str,
                        'order_count': 0,
                        'total_sales': 0.0
                    })
                current_date += timedelta(days=1)
            
            return trend_data
        except Exception as e:
            return None, f"Failed to get sales trend: {str(e)}"
    
    @staticmethod
    def get_inventory_by_category():
        """
        Get inventory distribution by category
        Returns: List of categories with stock data
        """
        try:
            results = db.session.query(
                Category.name,
                func.count(Toy.toy_id).label('product_count'),
                func.sum(Toy.stock).label('total_stock'),
                func.sum(Toy.price * Toy.stock).label('total_value')
            ).join(
                Toy, Toy.category_id == Category.category_id
            ).group_by(
                Category.category_id, Category.name
            ).all()
            
            inventory_data = []
            for name, product_count, total_stock, total_value in results:
                inventory_data.append({
                    'category_name': name,
                    'product_count': int(product_count or 0),
                    'total_stock': int(total_stock or 0),
                    'total_value': float(total_value or 0)
                })
            
            return inventory_data
        except Exception as e:
            return None, f"Failed to get inventory by category: {str(e)}"
    
    @staticmethod
    def get_sales_report(start_date=None, end_date=None):
        """
        Generate comprehensive sales report for date range
        Returns: Complete sales report with all metrics
        """
        try:
            # Default to last 30 days if no dates provided
            if not end_date:
                end_date = datetime.utcnow()
            if not start_date:
                start_date = end_date - timedelta(days=30)
            
            # Convert string dates to datetime if needed
            if isinstance(start_date, str):
                start_date = datetime.strptime(start_date, '%Y-%m-%d')
            if isinstance(end_date, str):
                end_date = datetime.strptime(end_date, '%Y-%m-%d')
            
            # Get orders in date range
            orders = Order.query.filter(
                and_(
                    Order.created_at >= start_date,
                    Order.created_at <= end_date,
                    Order.status.in_(['pending', 'shipped', 'delivered'])
                )
            ).all()
            
            # Calculate metrics
            total_orders = len(orders)
            total_revenue = sum(order.total_amount for order in orders)
            average_order_value = total_revenue / total_orders if total_orders > 0 else 0
            
            # Get category breakdown
            category_sales = AnalyticsService.get_sales_by_category()
            
            # Get top products
            top_products = AnalyticsService.get_top_selling_products(10)
            
            return {
                'period': {
                    'start_date': start_date.strftime('%Y-%m-%d'),
                    'end_date': end_date.strftime('%Y-%m-%d')
                },
                'summary': {
                    'total_orders': total_orders,
                    'total_revenue': float(total_revenue),
                    'average_order_value': float(average_order_value)
                },
                'category_breakdown': category_sales,
                'top_products': top_products,
                'generated_at': datetime.utcnow().isoformat()
            }
        except Exception as e:
            return None, f"Failed to generate sales report: {str(e)}"
