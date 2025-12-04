"""
Cart Service - Business logic for shopping cart management
"""
from app import db
from app.models.cart import Cart
from app.models.toy import Toy

class CartService:
    """Service class for cart operations"""
    
    @staticmethod
    def add_to_cart(user_id, toy_id, quantity=1):
        """
        Add item to cart
        FR2.3: Customer shall add items to cart
        """
        # Verify toy exists
        toy = Toy.query.get(toy_id)
        if not toy:
            return None, "Toy not found"
        
        # Verify stock availability
        if not toy.is_in_stock(quantity):
            return None, f"Insufficient stock. Only {toy.stock} units available"
        
        # Check if item already in cart
        existing_cart_item = Cart.query.filter_by(
            user_id=user_id,
            toy_id=toy_id
        ).first()
        
        if existing_cart_item:
            # Update quantity
            new_quantity = existing_cart_item.quantity + quantity
            if not toy.is_in_stock(new_quantity):
                return None, f"Cannot add {quantity} more. Only {toy.stock} units available"
            
            existing_cart_item.quantity = new_quantity
        else:
            # Add new item
            cart_item = Cart(
                user_id=user_id,
                toy_id=toy_id,
                quantity=quantity
            )
            db.session.add(cart_item)
        
        try:
            db.session.commit()
            return CartService.get_user_cart(user_id), "Item added to cart"
        except Exception as e:
            db.session.rollback()
            return None, f"Failed to add to cart: {str(e)}"
    
    @staticmethod
    def get_user_cart(user_id):
        """Get user's cart with all items"""
        cart_items = Cart.query.filter_by(user_id=user_id).all()
        
        total = sum(item.toy.price * item.quantity for item in cart_items if item.toy)
        
        return {
            'items': [item.to_dict() for item in cart_items],
            'total': float(total),
            'item_count': len(cart_items)
        }
    
    @staticmethod
    def update_cart_item(user_id, cart_id, quantity):
        """
        Update cart item quantity
        FR2.3: Customer shall update cart items
        """
        cart_item = Cart.query.filter_by(
            cart_id=cart_id,
            user_id=user_id
        ).first()
        
        if not cart_item:
            return None, "Cart item not found"
        
        if quantity <= 0:
            return None, "Quantity must be greater than 0"
        
        # Verify stock availability
        if not cart_item.toy.is_in_stock(quantity):
            return None, f"Insufficient stock. Only {cart_item.toy.stock} units available"
        
        cart_item.quantity = quantity
        
        try:
            db.session.commit()
            return CartService.get_user_cart(user_id), "Cart updated"
        except Exception as e:
            db.session.rollback()
            return None, f"Failed to update cart: {str(e)}"
    
    @staticmethod
    def remove_from_cart(user_id, cart_id):
        """
        Remove item from cart
        FR2.3: Customer shall remove items from cart
        """
        cart_item = Cart.query.filter_by(
            cart_id=cart_id,
            user_id=user_id
        ).first()
        
        if not cart_item:
            return None, "Cart item not found"
        
        try:
            db.session.delete(cart_item)
            db.session.commit()
            return CartService.get_user_cart(user_id), "Item removed from cart"
        except Exception as e:
            db.session.rollback()
            return None, f"Failed to remove item: {str(e)}"
    
    @staticmethod
    def clear_cart(user_id):
        """Clear all items from user's cart"""
        try:
            Cart.query.filter_by(user_id=user_id).delete()
            db.session.commit()
            return True, "Cart cleared"
        except Exception as e:
            db.session.rollback()
            return False, f"Failed to clear cart: {str(e)}"
