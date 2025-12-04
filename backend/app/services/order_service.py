"""
Order Service - Business logic for order processing
"""
from app import db
from app.models.order import Order, OrderItem
from app.models.cart import Cart
from app.models.toy import Toy
from app.models.user import User
from datetime import datetime

class OrderService:
    """Service class for order operations"""
    
    @staticmethod
    def process_checkout(user_id, shipping_address):
        """
        Process checkout and create order
        FR2.4: Customer shall checkout and receive confirmation
        """
        # Get user's cart
        cart_items = Cart.query.filter_by(user_id=user_id).all()
        
        if not cart_items:
            return None, "Cart is empty"
        
        # Verify stock availability for all items
        for item in cart_items:
            if not item.toy.is_in_stock(item.quantity):
                return None, f"Insufficient stock for {item.toy.name}. Only {item.toy.stock} units available"
        
        # Calculate total amount
        total_amount = sum(item.toy.price * item.quantity for item in cart_items)
        
        # Create order
        order = Order(
            user_id=user_id,
            total_amount=total_amount,
            status='pending',
            shipping_address=shipping_address
        )
        
        try:
            db.session.add(order)
            db.session.flush()  # Get order_id before creating order items
            
            # Create order items and decrement stock
            for item in cart_items:
                order_item = OrderItem(
                    order_id=order.order_id,
                    toy_id=item.toy_id,
                    quantity=item.quantity,
                    price_at_purchase=item.toy.price
                )
                db.session.add(order_item)
                
                # Decrement stock
                item.toy.stock -= item.quantity
            
            # Clear cart
            Cart.query.filter_by(user_id=user_id).delete()
            
            db.session.commit()
            
            # Get user email for confirmation
            user = User.query.get(user_id)
            
            return order.to_dict(), f"Order placed successfully. Confirmation sent to {user.email}"
            
        except Exception as e:
            db.session.rollback()
            return None, f"Failed to process checkout: {str(e)}"
    
    @staticmethod
    def get_user_orders(user_id):
        """
        Get all orders for a user
        FR2.7: Customer shall view order history
        """
        orders = Order.query.filter_by(user_id=user_id).order_by(Order.created_at.desc()).all()
        return [order.to_dict() for order in orders]
    
    @staticmethod
    def get_order_by_id(order_id, user_id=None):
        """Get single order details"""
        query = Order.query.filter_by(order_id=order_id)
        
        # If user_id provided, verify ownership
        if user_id:
            query = query.filter_by(user_id=user_id)
        
        order = query.first()
        
        if not order:
            return None, "Order not found"
        
        return order.to_dict(), "Order retrieved successfully"
    
    @staticmethod
    def update_order_status(order_id, new_status):
        """
        Update order status (Admin only)
        Status flow: pending -> shipped -> delivered
        """
        valid_statuses = ['pending', 'shipped', 'delivered']
        
        if new_status not in valid_statuses:
            return None, f"Invalid status. Must be one of: {', '.join(valid_statuses)}"
        
        order = Order.query.get(order_id)
        
        if not order:
            return None, "Order not found"
        
        order.status = new_status
        
        try:
            db.session.commit()
            return order.to_dict(), f"Order status updated to {new_status}"
        except Exception as e:
            db.session.rollback()
            return None, f"Failed to update order status: {str(e)}"
    
    @staticmethod
    def get_all_orders(status=None):
        """Get all orders (Admin only)"""
        query = Order.query
        
        if status:
            query = query.filter_by(status=status)
        
        orders = query.order_by(Order.created_at.desc()).all()
        return [order.to_dict() for order in orders]
