"""
Supplier Service - Business logic for supplier management
"""
from app import db
from app.models.supplier import Supplier
from app.models.purchase_order import PurchaseOrder
from sqlalchemy import func

class SupplierService:
    """Service class for supplier operations"""
    
    @staticmethod
    def create_supplier(name, contact_person, email, phone, address):
        """
        Create a new supplier
        Validates uniqueness of name and email
        """
        # Check if supplier with same name exists
        existing_name = Supplier.query.filter_by(name=name).first()
        if existing_name:
            return None, f"Supplier with name '{name}' already exists"
        
        # Check if supplier with same email exists
        existing_email = Supplier.query.filter_by(email=email).first()
        if existing_email:
            return None, f"Supplier with email '{email}' already exists"
        
        # Validate email format
        if '@' not in email or '.' not in email:
            return None, "Invalid email format"
        
        # Create supplier
        supplier = Supplier(
            name=name,
            contact_person=contact_person,
            email=email,
            phone=phone,
            address=address
        )
        
        try:
            db.session.add(supplier)
            db.session.commit()
            return supplier.to_dict(), "Supplier created successfully"
        except Exception as e:
            db.session.rollback()
            return None, f"Failed to create supplier: {str(e)}"
    
    @staticmethod
    def get_all_suppliers(search=None, page=1, per_page=10):
        """
        Get all suppliers with optional search and pagination
        """
        query = Supplier.query
        
        # Apply search filter
        if search:
            query = query.filter(
                db.or_(
                    Supplier.name.ilike(f'%{search}%'),
                    Supplier.contact_person.ilike(f'%{search}%'),
                    Supplier.email.ilike(f'%{search}%')
                )
            )
        
        # Apply pagination
        total = query.count()
        suppliers = query.order_by(Supplier.name).paginate(
            page=page, per_page=per_page, error_out=False
        )
        
        return {
            'suppliers': [s.to_dict_detailed() for s in suppliers.items],
            'total': total,
            'page': page,
            'per_page': per_page,
            'total_pages': suppliers.pages
        }
    
    @staticmethod
    def get_supplier_by_id(supplier_id):
        """Get supplier by ID with detailed information"""
        supplier = Supplier.query.get(supplier_id)
        
        if not supplier:
            return None, "Supplier not found"
        
        return supplier.to_dict_detailed(), "Supplier retrieved successfully"
    
    @staticmethod
    def update_supplier(supplier_id, name=None, contact_person=None, email=None, phone=None, address=None):
        """
        Update supplier information
        Validates uniqueness of name and email if changed
        """
        supplier = Supplier.query.get(supplier_id)
        
        if not supplier:
            return None, "Supplier not found"
        
        # Check name uniqueness if changed
        if name and name != supplier.name:
            existing = Supplier.query.filter_by(name=name).first()
            if existing:
                return None, f"Supplier with name '{name}' already exists"
            supplier.name = name
        
        # Check email uniqueness if changed
        if email and email != supplier.email:
            existing = Supplier.query.filter_by(email=email).first()
            if existing:
                return None, f"Supplier with email '{email}' already exists"
            # Validate email format
            if '@' not in email or '.' not in email:
                return None, "Invalid email format"
            supplier.email = email
        
        # Update other fields
        if contact_person:
            supplier.contact_person = contact_person
        if phone:
            supplier.phone = phone
        if address:
            supplier.address = address
        
        try:
            db.session.commit()
            return supplier.to_dict(), "Supplier updated successfully"
        except Exception as e:
            db.session.rollback()
            return None, f"Failed to update supplier: {str(e)}"
    
    @staticmethod
    def delete_supplier(supplier_id):
        """
        Delete supplier
        Prevents deletion if supplier has purchase orders
        """
        supplier = Supplier.query.get(supplier_id)
        
        if not supplier:
            return None, "Supplier not found"
        
        # Check if supplier has purchase orders
        po_count = supplier.purchase_orders.count()
        if po_count > 0:
            return None, f"Cannot delete supplier with {po_count} purchase orders. Please reassign or delete purchase orders first."
        
        try:
            db.session.delete(supplier)
            db.session.commit()
            return True, "Supplier deleted successfully"
        except Exception as e:
            db.session.rollback()
            return None, f"Failed to delete supplier: {str(e)}"
    
    @staticmethod
    def get_supplier_purchase_orders(supplier_id, status=None):
        """Get all purchase orders for a supplier"""
        supplier = Supplier.query.get(supplier_id)
        
        if not supplier:
            return None, "Supplier not found"
        
        query = supplier.purchase_orders
        
        if status:
            query = query.filter_by(status=status)
        
        orders = query.order_by(PurchaseOrder.order_date.desc()).all()
        
        return [po.to_dict() for po in orders], "Purchase orders retrieved successfully"
    
    @staticmethod
    def get_cost_comparison(toy_id):
        """
        Compare costs across suppliers for a specific toy
        Returns average cost per supplier and identifies cheapest
        """
        from app.models.toy import Toy
        
        toy = Toy.query.get(toy_id)
        if not toy:
            return None, "Toy not found"
        
        # Get all purchase orders for this toy grouped by supplier
        results = db.session.query(
            Supplier.supplier_id,
            Supplier.name,
            func.count(PurchaseOrder.po_id).label('order_count'),
            func.avg(PurchaseOrder.unit_cost).label('avg_cost'),
            func.min(PurchaseOrder.unit_cost).label('min_cost'),
            func.max(PurchaseOrder.unit_cost).label('max_cost'),
            func.sum(PurchaseOrder.quantity_ordered).label('total_quantity')
        ).join(
            PurchaseOrder, Supplier.supplier_id == PurchaseOrder.supplier_id
        ).filter(
            PurchaseOrder.toy_id == toy_id
        ).group_by(
            Supplier.supplier_id, Supplier.name
        ).all()
        
        if not results:
            return None, "No purchase orders found for this toy"
        
        comparison_data = []
        cheapest_supplier = None
        lowest_avg_cost = float('inf')
        
        for result in results:
            avg_cost = float(result.avg_cost) if result.avg_cost else 0
            
            supplier_data = {
                'supplier_id': result.supplier_id,
                'supplier_name': result.name,
                'order_count': result.order_count,
                'avg_cost': round(avg_cost, 2),
                'min_cost': float(result.min_cost) if result.min_cost else 0,
                'max_cost': float(result.max_cost) if result.max_cost else 0,
                'total_quantity': result.total_quantity
            }
            
            comparison_data.append(supplier_data)
            
            if avg_cost < lowest_avg_cost:
                lowest_avg_cost = avg_cost
                cheapest_supplier = supplier_data
        
        return {
            'toy_id': toy_id,
            'toy_name': toy.name,
            'suppliers': comparison_data,
            'cheapest_supplier': cheapest_supplier,
            'total_suppliers': len(comparison_data)
        }, "Cost comparison retrieved successfully"
