-- Simple ALTER script for MySQL Workbench
-- Add missing columns to suppliers and purchase_orders tables
-- Run each ALTER statement one by one
-- If a column already exists, MySQL will show an error but it's safe to ignore

-- ============================================
-- ADD COLUMNS TO SUPPLIERS TABLE
-- ============================================

-- Add updated_at column to suppliers
ALTER TABLE suppliers 
ADD COLUMN updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP;
-- If error "Duplicate column name 'updated_at'" appears, it means column already exists - IGNORE IT

-- ============================================
-- ADD COLUMNS TO PURCHASE_ORDERS TABLE
-- ============================================

-- Add received_date column to purchase_orders
ALTER TABLE purchase_orders 
ADD COLUMN received_date DATETIME NULL AFTER notes;
-- If error "Duplicate column name 'received_date'" appears, it means column already exists - IGNORE IT

-- Add updated_at column to purchase_orders
ALTER TABLE purchase_orders 
ADD COLUMN updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP;
-- If error "Duplicate column name 'updated_at'" appears, it means column already exists - IGNORE IT

-- ============================================
-- ADD INDEXES FOR PERFORMANCE
-- ============================================

-- Indexes on suppliers table
ALTER TABLE suppliers ADD INDEX idx_supplier_name (name);
ALTER TABLE suppliers ADD INDEX idx_supplier_email (email);
-- If error "Duplicate key name" appears, it means index already exists - IGNORE IT

-- Indexes on purchase_orders table
ALTER TABLE purchase_orders ADD INDEX idx_po_supplier (supplier_id);
ALTER TABLE purchase_orders ADD INDEX idx_po_toy (toy_id);
ALTER TABLE purchase_orders ADD INDEX idx_po_status (status);
ALTER TABLE purchase_orders ADD INDEX idx_po_created_by (created_by);
ALTER TABLE purchase_orders ADD INDEX idx_po_order_date (order_date);
ALTER TABLE purchase_orders ADD INDEX idx_po_composite_supplier_status (supplier_id, status);
ALTER TABLE purchase_orders ADD INDEX idx_po_composite_toy_status (toy_id, status);
-- If error "Duplicate key name" appears, it means index already exists - IGNORE IT

-- ============================================
-- VERIFY CHANGES
-- ============================================

-- Check suppliers table structure
DESCRIBE suppliers;

-- Check purchase_orders table structure
DESCRIBE purchase_orders;

-- Show indexes on suppliers
SHOW INDEX FROM suppliers;

-- Show indexes on purchase_orders
SHOW INDEX FROM purchase_orders;

SELECT 'Migration completed successfully!' AS status;
