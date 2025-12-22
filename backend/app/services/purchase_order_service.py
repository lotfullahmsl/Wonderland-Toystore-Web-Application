"""
Purchase Order Service - Business logic for purchase order management
"""
from app import db
from app.models.purchase_order import PurchaseOrder
from app.models.supplier import Supplier
from app.models.toy import Toy
from datetime import datetime, timedelta

class PurchaseOrderService:
    """Service class for purchase order operations"""
    
    @staticmethod
    def create_purchase_order(supplier_id, toy_id, created_by, quantity_ordered, unit_cost, expected_delivery_date=None, notes=None):
        """
        Create a new purchase order
        Validates supplier and toy exist
        Calculates total cost automatically
        """
        # Validate supplier exists
        supplier = Supplier.query.get(supplier_id)
        if not supplier:
            return None, "Supplier not found"
        
        # Validate toy exists
        toy = Toy.query.get(toy_id)
        if not toy:
            return None, "Toy not found"
        
        # Validate quantity
        if quantity_ordered <= 0:
            return None, "Quantity must be greater than 0"
        
        # Validate unit cost
        if unit_cost <= 0:
            return None, "Unit cost must be greater than 0"
        
        # Calculate total cost
        total_cost = quantity_ordered * unit_cost
        
        # Create purchase order
        po = PurchaseOrder(
            supplier_id=supplier_id,
            toy_id=toy_id,
            created_by=created_by,
            quantity_ordered=quantity_ordered,
            unit_cost=unit_cost,
            total_cost=total_cost,
            status='pending',
            expected_delivery_date=expected_delivery_date,
            notes=notes
        )
        
        try:
            db.session.add(po)
            db.session.commit()
            return po.to_dict(), "Purchase order created successfully"
        except Exception as e:
            db.session.rollback()
            return None, f"Failed to create purchase order: {str(e)}"
    
    @staticmethod
    def get_all_purchase_orders(status=None, supplier_id=None, toy_id=None, page=1, per_page=20):
        """
        Get all purchase orders with optional filters and pagination
        """
        query = PurchaseOrder.query
        
        # Apply filters
        if status:
            query = query.filter_by(status=status)
        if supplier_id:
            query = query.filter_by(supplier_id=supplier_id)
        if toy_id:
            query = query.filter_by(toy_id=toy_id)
        
        # Apply pagination
        total = query.count()
        orders = query.order_by(PurchaseOrder.order_date.desc()).paginate(
            page=page, per_page=per_page, error_out=False
        )
        
        return {
            'purchase_orders': [po.to_dict() for po in orders.items],
            'total': total,
            'page': page,
            'per_page': per_page,
            'total_pages': orders.pages
        }
    
    @staticmethod
    def get_purchase_order_by_id(po_id):
        """Get purchase order by ID"""
        po = PurchaseOrder.query.get(po_id)
        
        if not po:
            return None, "Purchase order not found"
        
        return po.to_dict(), "Purchase order retrieved successfully"
    
    @staticmethod
    def update_purchase_order_status(po_id, new_status, admin_id):
        """
        Update purchase order status
        If status is 'received', increment toy stock automatically
        """
        valid_statuses = ['pending', 'approved', 'received', 'cancelled']
        
        if new_status not in valid_statuses:
            return None, f"Invalid status. Must be one of: {', '.join(valid_statuses)}"
        
        po = PurchaseOrder.query.get(po_id)
        
        if not po:
            return None, "Purchase order not found"
        
        # Prevent changing status from 'received' or 'cancelled'
        if po.status in ['received', 'cancelled']:
            return None, f"Cannot change status from '{po.status}'"
        
        old_status = po.status
        po.status = new_status
        
        # If status is 'received', increment toy stock
        if new_status == 'received':
            toy = Toy.query.get(po.toy_id)
            if toy:
                toy.stock += po.quantity_ordered
                po.received_date = datetime.utcnow()
                message = f"Purchase order marked as received. Stock for '{toy.name}' increased from {toy.stock - po.quantity_ordered} to {toy.stock}"
            else:
                return None, "Toy not found for stock update"
        else:
            message = f"Purchase order status updated from '{old_status}' to '{new_status}'"
        
        try:
            db.session.commit()
            return po.to_dict(), message
        except Exception as e:
            db.session.rollback()
            return None, f"Failed to update purchase order status: {str(e)}"
    
    @staticmethod
    def auto_generate_purchase_orders(admin_id, low_stock_threshold=10, target_stock=50):
        """
        Auto-generate purchase orders for all low-stock toys
        Creates PO for each toy with stock below threshold
        Assumes first available supplier (in real system, would use supplier-toy mapping)
        """
        # Find all toys with low stock
        low_stock_toys = Toy.query.filter(Toy.stock < low_stock_threshold).all()
        
        if not low_stock_toys:
            return [], "No low-stock toys found"
        
        # Get all suppliers
        suppliers = Supplier.query.all()
        
        if not suppliers:
            return None, "No suppliers available. Please add suppliers first."
        
        created_pos = []
        errors = []
        
        for toy in low_stock_toys:
            # Calculate quantity needed to reach target stock
            quantity_needed = target_stock - toy.stock
            
            if quantity_needed <= 0:
                continue
            
            # Use first supplier (in real system, would use supplier-toy mapping or cheapest supplier)
            supplier = suppliers[0]
            
            # Estimate unit cost (in real system, would use historical data or supplier pricing)
            # For now, use toy price as base cost
            estimated_unit_cost = float(toy.price) * 0.6  # Assume 60% of retail price
            
            # Calculate expected delivery (7 days from now)
            expected_delivery = datetime.utcnow().date() + timedelta(days=7)
            
            # Create purchase order
            po, message = PurchaseOrderService.create_purchase_order(
                supplier_id=supplier.supplier_id,
                toy_id=toy.toy_id,
                created_by=admin_id,
                quantity_ordered=quantity_needed,
                unit_cost=estimated_unit_cost,
                expected_delivery_date=expected_delivery,
                notes=f"Auto-generated from low stock alert. Current stock: {toy.stock}"
            )
            
            if po:
                created_pos.append(po)
            else:
                errors.append(f"Failed to create PO for {toy.name}: {message}")
        
        if not created_pos:
            return None, "Failed to create any purchase orders. " + "; ".join(errors)
        
        return created_pos, f"Successfully created {len(created_pos)} purchase orders for low-stock toys"
    
    @staticmethod
    def update_purchase_order(po_id, quantity_ordered=None, unit_cost=None, expected_delivery_date=None, notes=None):
        """
        Update purchase order details
        Only allowed for 'pending' status
        Recalculates total cost if quantity or unit cost changed
        """
        po = PurchaseOrder.query.get(po_id)
        
        if not po:
            return None, "Purchase order not found"
        
        # Only allow updates for pending orders
        if po.status != 'pending':
            return None, f"Cannot update purchase order with status '{po.status}'. Only 'pending' orders can be updated."
        
        # Update fields
        if quantity_ordered is not None:
            if quantity_ordered <= 0:
                return None, "Quantity must be greater than 0"
            po.quantity_ordered = quantity_ordered
        
        if unit_cost is not None:
            if unit_cost <= 0:
                return None, "Unit cost must be greater than 0"
            po.unit_cost = unit_cost
        
        # Recalculate total cost if quantity or unit cost changed
        if quantity_ordered is not None or unit_cost is not None:
            po.total_cost = po.quantity_ordered * po.unit_cost
        
        if expected_delivery_date is not None:
            po.expected_delivery_date = expected_delivery_date
        
        if notes is not None:
            po.notes = notes
        
        try:
            db.session.commit()
            return po.to_dict(), "Purchase order updated successfully"
        except Exception as e:
            db.session.rollback()
            return None, f"Failed to update purchase order: {str(e)}"
    
    @staticmethod
    def delete_purchase_order(po_id):
        """
        Delete purchase order
        Only allowed for 'pending' or 'cancelled' status
        """
        po = PurchaseOrder.query.get(po_id)
        
        if not po:
            return None, "Purchase order not found"
        
        # Only allow deletion for pending or cancelled orders
        if po.status not in ['pending', 'cancelled']:
            return None, f"Cannot delete purchase order with status '{po.status}'. Only 'pending' or 'cancelled' orders can be deleted."
        
        try:
            db.session.delete(po)
            db.session.commit()
            return True, "Purchase order deleted successfully"
        except Exception as e:
            db.session.rollback()
            return None, f"Failed to delete purchase order: {str(e)}"
    
    @staticmethod
    def get_purchase_order_statistics():
        """Get statistics about purchase orders"""
        from sqlalchemy import func
        
        stats = db.session.query(
            func.count(PurchaseOrder.po_id).label('total_orders'),
            func.sum(PurchaseOrder.total_cost).label('total_value'),
            func.count(PurchaseOrder.po_id).filter(PurchaseOrder.status == 'pending').label('pending_count'),
            func.count(PurchaseOrder.po_id).filter(PurchaseOrder.status == 'approved').label('approved_count'),
            func.count(PurchaseOrder.po_id).filter(PurchaseOrder.status == 'received').label('received_count'),
            func.count(PurchaseOrder.po_id).filter(PurchaseOrder.status == 'cancelled').label('cancelled_count')
        ).first()
        
        return {
            'total_orders': stats.total_orders or 0,
            'total_value': float(stats.total_value) if stats.total_value else 0,
            'pending_count': stats.pending_count or 0,
            'approved_count': stats.approved_count or 0,
            'received_count': stats.received_count or 0,
            'cancelled_count': stats.cancelled_count or 0
        }
