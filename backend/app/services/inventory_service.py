"""
Inventory Service - Business logic for inventory management
"""
from app import db
from app.models.toy import Toy
from app.models.category import Category
from app.models.order import OrderItem
from sqlalchemy import or_

class InventoryService:
    """Service class for inventory operations"""
    
    @staticmethod
    def create_category(name, description=None):
        """Create a new category"""
        # Check if category already exists
        existing = Category.query.filter_by(name=name).first()
        if existing:
            return None, "Category already exists"
        
        category = Category(name=name, description=description)
        
        try:
            db.session.add(category)
            db.session.commit()
            return category, "Category created successfully"
        except Exception as e:
            db.session.rollback()
            return None, f"Failed to create category: {str(e)}"
    
    @staticmethod
    def get_all_categories():
        """Get all categories"""
        return Category.query.all()
    
    @staticmethod
    def add_toy(name, category_id, price, stock, attributes=None, image_url=None):
        """
        Add new toy to inventory
        FR1.1: Admin shall add toys with details
        """
        # Validate price and stock
        if price <= 0:
            return None, "Price must be greater than 0"
        
        if stock < 0:
            return None, "Stock cannot be negative"
        
        # Validate category exists
        category = Category.query.get(category_id)
        if not category:
            return None, "Category not found"
        
        # Create new toy
        toy = Toy(
            name=name,
            category_id=category_id,
            price=price,
            stock=stock,
            attributes=attributes,
            image_url=image_url
        )
        
        try:
            db.session.add(toy)
            db.session.commit()
            
            # Check for low stock alert
            if toy.stock < 10:
                return toy, f"Toy added successfully. Warning: Low stock ({toy.stock} units)"
            
            return toy, "Toy added successfully"
        except Exception as e:
            db.session.rollback()
            return None, f"Failed to add toy: {str(e)}"
    
    @staticmethod
    def get_all_toys(page=1, per_page=10, category_id=None, min_price=None, max_price=None, search=None, sort_by='name'):
        """
        Get all toys with filters and pagination
        FR2.1: Customer shall search/filter toys
        """
        query = Toy.query
        
        # Filter by category
        if category_id:
            query = query.filter_by(category_id=category_id)
        
        # Filter by price range
        if min_price is not None:
            query = query.filter(Toy.price >= min_price)
        if max_price is not None:
            query = query.filter(Toy.price <= max_price)
        
        # Search by name
        if search:
            query = query.filter(Toy.name.ilike(f'%{search}%'))
        
        # Sort
        if sort_by == 'price_asc':
            query = query.order_by(Toy.price.asc())
        elif sort_by == 'price_desc':
            query = query.order_by(Toy.price.desc())
        elif sort_by == 'stock':
            query = query.order_by(Toy.stock.desc())
        else:  # default: name
            query = query.order_by(Toy.name.asc())
        
        # Paginate
        pagination = query.paginate(page=page, per_page=per_page, error_out=False)
        
        return pagination.items, pagination.total, pagination.pages
    
    @staticmethod
    def get_toy_by_id(toy_id):
        """
        Get toy by ID
        FR2.2: System shall display toy details
        """
        return Toy.query.get(toy_id)
    
    @staticmethod
    def update_toy(toy_id, name=None, price=None, stock=None, attributes=None, image_url=None):
        """
        Update toy details
        FR1.3: Admin shall update toy details
        """
        toy = Toy.query.get(toy_id)
        
        if not toy:
            return None, "Toy not found"
        
        # Update fields if provided
        if name is not None:
            toy.name = name
        
        if price is not None:
            if price <= 0:
                return None, "Price must be greater than 0"
            toy.price = price
        
        if stock is not None:
            if stock < 0:
                return None, "Stock cannot be negative"
            toy.stock = stock
        
        if attributes is not None:
            toy.attributes = attributes
        
        if image_url is not None:
            toy.image_url = image_url
        
        try:
            db.session.commit()
            
            # Check for low stock alert
            if toy.stock < 10:
                return toy, f"Toy updated successfully. Warning: Low stock ({toy.stock} units)"
            
            return toy, "Toy updated successfully"
        except Exception as e:
            db.session.rollback()
            return None, f"Failed to update toy: {str(e)}"
    
    @staticmethod
    def delete_toy(toy_id):
        """
        Delete toy from inventory
        FR1.4: Admin shall delete toys with confirmation
        """
        toy = Toy.query.get(toy_id)
        
        if not toy:
            return False, "Toy not found"
        
        # Check if toy is in any active orders (pending or shipped)
        active_orders = OrderItem.query.join(OrderItem.order).filter(
            OrderItem.toy_id == toy_id,
            or_(Order.status == 'pending', Order.status == 'shipped')
        ).first()
        
        if active_orders:
            return False, "Cannot delete toy: It is in active orders"
        
        try:
            db.session.delete(toy)
            db.session.commit()
            return True, "Toy deleted successfully"
        except Exception as e:
            db.session.rollback()
            return False, f"Failed to delete toy: {str(e)}"
    
    @staticmethod
    def get_low_stock_toys(threshold=10):
        """Get toys with stock below threshold"""
        return Toy.query.filter(Toy.stock < threshold).all()
    
    @staticmethod
    def search_inventory(search_term=None, category_id=None, stock_level=None):
        """
        Search inventory
        FR1.6: Admin shall search inventory
        """
        query = Toy.query
        
        if search_term:
            query = query.filter(Toy.name.ilike(f'%{search_term}%'))
        
        if category_id:
            query = query.filter_by(category_id=category_id)
        
        if stock_level == 'low':
            query = query.filter(Toy.stock < 10)
        elif stock_level == 'out':
            query = query.filter(Toy.stock == 0)
        
        return query.all()
