"""
Report Service - Business logic for reporting and analytics
"""
from app import db
from app.models.report import Report
from app.models.order import Order, OrderItem
from app.models.toy import Toy
from app.models.category import Category
from datetime import datetime, timedelta
from sqlalchemy import func, desc

class ReportService:
    """Service class for report operations"""
    
    @staticmethod
    def generate_sales_report(admin_id, start_date, end_date):
        """
        Generate sales report for date range
        FR4.1: Sales Reports by Date Range
        """
        try:
            # Parse dates
            start = datetime.fromisoformat(start_date) if isinstance(start_date, str) else start_date
            end = datetime.fromisoformat(end_date) if isinstance(end_date, str) else end_date
            
            # Query orders in date range
            orders = Order.query.filter(
                Order.created_at >= start,
                Order.created_at <= end
            ).all()
            
            # Calculate metrics
            total_orders = len(orders)
            total_revenue = sum(float(order.total_amount) for order in orders)
            average_order_value = total_revenue / total_orders if total_orders > 0 else 0
            
            # Sales by category
            category_sales = db.session.query(
                Category.name,
                func.sum(OrderItem.quantity).label('quantity_sold'),
                func.sum(OrderItem.quantity * OrderItem.price_at_purchase).label('revenue')
            ).join(Toy, OrderItem.toy_id == Toy.toy_id)\
             .join(Category, Toy.category_id == Category.category_id)\
             .join(Order, OrderItem.order_id == Order.order_id)\
             .filter(Order.created_at >= start, Order.created_at <= end)\
             .group_by(Category.name)\
             .all()
            
            category_breakdown = [
                {
                    'category': cat[0],
                    'quantity_sold': int(cat[1]) if cat[1] else 0,
                    'revenue': float(cat[2]) if cat[2] else 0
                }
                for cat in category_sales
            ]
            
            # Top selling toys
            top_toys = db.session.query(
                Toy.name,
                func.sum(OrderItem.quantity).label('quantity_sold'),
                func.sum(OrderItem.quantity * OrderItem.price_at_purchase).label('revenue')
            ).join(OrderItem, Toy.toy_id == OrderItem.toy_id)\
             .join(Order, OrderItem.order_id == Order.order_id)\
             .filter(Order.created_at >= start, Order.created_at <= end)\
             .group_by(Toy.toy_id, Toy.name)\
             .order_by(desc('quantity_sold'))\
             .limit(10)\
             .all()
            
            top_sellers = [
                {
                    'toy_name': toy[0],
                    'quantity_sold': int(toy[1]) if toy[1] else 0,
                    'revenue': float(toy[2]) if toy[2] else 0
                }
                for toy in top_toys
            ]
            
            # Create report data
            report_data = {
                'period': {
                    'start_date': start.isoformat(),
                    'end_date': end.isoformat()
                },
                'summary': {
                    'total_orders': total_orders,
                    'total_revenue': round(total_revenue, 2),
                    'average_order_value': round(average_order_value, 2)
                },
                'category_breakdown': category_breakdown,
                'top_sellers': top_sellers
            }
            
            # Save report
            report = Report(
                admin_id=admin_id,
                type='sales',
                data=report_data
            )
            db.session.add(report)
            db.session.commit()
            
            return report, "Sales report generated successfully"
            
        except Exception as e:
            db.session.rollback()
            return None, f"Failed to generate report: {str(e)}"
    
    @staticmethod
    def get_low_stock_items(threshold=10):
        """
        Get toys with low stock
        FR4.2: Low Stock Alerts
        """
        low_stock_toys = Toy.query.filter(Toy.stock < threshold).all()
        
        return [
            {
                **toy.to_dict(),
                'reorder_quantity': max(50 - toy.stock, 0)  # Suggest reorder to reach 50 units
            }
            for toy in low_stock_toys
        ]
    
    @staticmethod
    def generate_inventory_report(admin_id):
        """
        Generate inventory summary report
        """
        try:
            # Total inventory value
            total_value = db.session.query(
                func.sum(Toy.price * Toy.stock)
            ).scalar() or 0
            
            # Count toys and categories
            total_toys = Toy.query.count()
            total_categories = Category.query.count()
            
            # Inventory by category
            category_inventory = db.session.query(
                Category.name,
                func.count(Toy.toy_id).label('toy_count'),
                func.sum(Toy.stock).label('total_stock'),
                func.sum(Toy.price * Toy.stock).label('total_value')
            ).join(Toy, Category.category_id == Toy.category_id)\
             .group_by(Category.name)\
             .all()
            
            category_breakdown = [
                {
                    'category': cat[0],
                    'toy_count': int(cat[1]) if cat[1] else 0,
                    'total_stock': int(cat[2]) if cat[2] else 0,
                    'total_value': float(cat[3]) if cat[3] else 0
                }
                for cat in category_inventory
            ]
            
            # Create report data
            report_data = {
                'summary': {
                    'total_inventory_value': float(total_value),
                    'total_toys': total_toys,
                    'total_categories': total_categories
                },
                'category_breakdown': category_breakdown
            }
            
            # Save report
            report = Report(
                admin_id=admin_id,
                type='inventory',
                data=report_data
            )
            db.session.add(report)
            db.session.commit()
            
            return report, "Inventory report generated successfully"
            
        except Exception as e:
            db.session.rollback()
            return None, f"Failed to generate report: {str(e)}"
    
    @staticmethod
    def get_sales_trends(days=30):
        """
        Get sales trends for last N days
        """
        end_date = datetime.utcnow()
        start_date = end_date - timedelta(days=days)
        
        # Daily sales
        daily_sales = db.session.query(
            func.date(Order.created_at).label('date'),
            func.count(Order.order_id).label('order_count'),
            func.sum(Order.total_amount).label('revenue')
        ).filter(Order.created_at >= start_date)\
         .group_by(func.date(Order.created_at))\
         .order_by('date')\
         .all()
        
        trends = [
            {
                'date': str(day[0]),
                'order_count': int(day[1]) if day[1] else 0,
                'revenue': float(day[2]) if day[2] else 0
            }
            for day in daily_sales
        ]
        
        return trends
    
    @staticmethod
    def export_report_csv(report_id):
        """
        Export report as CSV
        FR4.4: Export Reports as CSV
        """
        report = Report.query.get(report_id)
        
        if not report:
            return None, "Report not found"
        
        # Generate CSV content based on report type
        if report.type == 'sales':
            csv_lines = ["Sales Report\n"]
            csv_lines.append(f"Period: {report.data['period']['start_date']} to {report.data['period']['end_date']}\n\n")
            csv_lines.append("Summary\n")
            csv_lines.append(f"Total Orders,{report.data['summary']['total_orders']}\n")
            csv_lines.append(f"Total Revenue,${report.data['summary']['total_revenue']}\n")
            csv_lines.append(f"Average Order Value,${report.data['summary']['average_order_value']}\n\n")
            
            csv_lines.append("Category Breakdown\n")
            csv_lines.append("Category,Quantity Sold,Revenue\n")
            for cat in report.data['category_breakdown']:
                csv_lines.append(f"{cat['category']},{cat['quantity_sold']},${cat['revenue']}\n")
            
            csv_lines.append("\nTop Sellers\n")
            csv_lines.append("Toy Name,Quantity Sold,Revenue\n")
            for toy in report.data['top_sellers']:
                csv_lines.append(f"{toy['toy_name']},{toy['quantity_sold']},${toy['revenue']}\n")
            
            return ''.join(csv_lines), "CSV generated successfully"
        
        return None, "Report type not supported for CSV export"
    
    @staticmethod
    def get_all_reports(admin_id=None, report_type=None):
        """Get all reports with optional filters"""
        query = Report.query
        
        if admin_id:
            query = query.filter_by(admin_id=admin_id)
        
        if report_type:
            query = query.filter_by(type=report_type)
        
        reports = query.order_by(Report.generated_at.desc()).all()
        return [report.to_dict() for report in reports]
