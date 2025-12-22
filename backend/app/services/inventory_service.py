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
    def add_toy(name, category_id, price, stock, attributes=None, image_url=None, preferred_supplier_id=None):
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
            image_url=image_url,
            preferred_supplier_id=preferred_supplier_id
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
    def update_toy(toy_id, name=None, price=None, stock=None, attributes=None, image_url=None, preferred_supplier_id=None):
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
        
        if preferred_supplier_id is not None:
            toy.preferred_supplier_id = preferred_supplier_id
        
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

    @staticmethod
    def import_from_csv(file):
        """Import products from CSV file"""
        import csv
        import io
        
        # Read CSV file
        stream = io.StringIO(file.stream.read().decode("UTF8"), newline=None)
        csv_reader = csv.DictReader(stream)
        
        # Validate CSV structure
        required_columns = ['name', 'description', 'price', 'stock_quantity', 'category_id', 'age_group', 'brand']
        first_row = next(csv_reader, None)
        if not first_row:
            raise ValueError("CSV file is empty")
        
        missing_columns = [col for col in required_columns if col not in first_row.keys()]
        if missing_columns:
            raise ValueError(f"Missing required columns: {', '.join(missing_columns)}")
        
        # Reset reader
        stream.seek(0)
        csv_reader = csv.DictReader(stream)
        
        imported_count = 0
        skipped_count = 0
        errors = []
        
        for row_num, row in enumerate(csv_reader, start=2):  # Start at 2 (header is row 1)
            try:
                # Validate row
                validation_errors = InventoryService._validate_csv_row(row, row_num)
                if validation_errors:
                    errors.append(f"Row {row_num}: {'; '.join(validation_errors)}")
                    skipped_count += 1
                    continue
                
                # Create toy
                toy = Toy(
                    name=row['name'].strip(),
                    category_id=int(row['category_id']),
                    price=float(row['price']),
                    stock=int(row['stock_quantity']),
                    image_url=row.get('image_url', '').strip() or None,
                    average_rating=float(row.get('average_rating', 0.0)),
                    review_count=int(row.get('review_count', 0)),
                    attributes={
                        'age_group': row.get('age_group', '').strip(),
                        'brand': row.get('brand', '').strip(),
                        'description': row.get('description', '').strip()
                    }
                )
                
                db.session.add(toy)
                imported_count += 1
                
                # Commit in batches of 50
                if imported_count % 50 == 0:
                    db.session.commit()
                    
            except Exception as e:
                errors.append(f"Row {row_num}: {str(e)}")
                skipped_count += 1
                continue
        
        # Final commit
        db.session.commit()
        
        return {
            'imported': imported_count,
            'skipped': skipped_count,
            'errors': errors[:10]  # Return first 10 errors
        }
    
    @staticmethod
    def _validate_csv_row(row, row_num):
        """Validate a single CSV row"""
        errors = []
        
        # Required fields
        required_fields = ['name', 'description', 'price', 'stock_quantity', 'category_id', 'age_group', 'brand']
        for field in required_fields:
            if not row.get(field) or str(row.get(field)).strip() == '':
                errors.append(f"Missing required field: {field}")
        
        # Validate price
        try:
            price = float(row.get('price', 0))
            if price <= 0:
                errors.append("Price must be greater than 0")
        except ValueError:
            errors.append("Invalid price format")
        
        # Validate stock_quantity
        try:
            stock = int(row.get('stock_quantity', 0))
            if stock < 0:
                errors.append("Stock quantity cannot be negative")
        except ValueError:
            errors.append("Invalid stock quantity format")
        
        # Validate category_id
        try:
            category_id = int(row.get('category_id', 0))
            if category_id not in [1, 2, 3, 4, 5]:
                errors.append("Category ID must be between 1 and 5")
        except ValueError:
            errors.append("Invalid category ID format")
        
        # Validate average_rating
        if row.get('average_rating'):
            try:
                rating = float(row.get('average_rating', 0))
                if rating < 0 or rating > 5:
                    errors.append("Average rating must be between 0 and 5")
            except ValueError:
                errors.append("Invalid average rating format")
        
        # Validate review_count
        if row.get('review_count'):
            try:
                review_count = int(row.get('review_count', 0))
                if review_count < 0:
                    errors.append("Review count cannot be negative")
            except ValueError:
                errors.append("Invalid review count format")
        
        return errors
