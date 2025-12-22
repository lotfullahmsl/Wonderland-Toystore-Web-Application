-- Add missing columns to suppliers and purchase_orders tables
-- Run this after verifying the tables exist
-- MySQL Workbench compatible syntax

-- Check and add updated_at to suppliers table
-- Run this line by line in MySQL Workbench
SET @col_exists = 0;
SELECT COUNT(*) INTO @col_exists 
FROM information_schema.COLUMNS 
WHERE TABLE_SCHEMA = DATABASE() 
  AND TABLE_NAME = 'suppliers' 
  AND COLUMN_NAME = 'updated_at';

SET @query = IF(@col_exists = 0,
    'ALTER TABLE suppliers ADD COLUMN updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP',
    'SELECT "Column updated_at already exists in suppliers" AS message');
PREPARE stmt FROM @query;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- Check and add received_date to purchase_orders table
SET @col_exists = 0;
SELECT COUNT(*) INTO @col_exists 
FROM information_schema.COLUMNS 
WHERE TABLE_SCHEMA = DATABASE() 
  AND TABLE_NAME = 'purchase_orders' 
  AND COLUMN_NAME = 'received_date';

SET @query = IF(@col_exists = 0,
    'ALTER TABLE purchase_orders ADD COLUMN received_date DATETIME NULL AFTER notes',
    'SELECT "Column received_date already exists in purchase_orders" AS message');
PREPARE stmt FROM @query;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- Check and add updated_at to purchase_orders table
SET @col_exists = 0;
SELECT COUNT(*) INTO @col_exists 
FROM information_schema.COLUMNS 
WHERE TABLE_SCHEMA = DATABASE() 
  AND TABLE_NAME = 'purchase_orders' 
  AND COLUMN_NAME = 'updated_at';

SET @query = IF(@col_exists = 0,
    'ALTER TABLE purchase_orders ADD COLUMN updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP',
    'SELECT "Column updated_at already exists in purchase_orders" AS message');
PREPARE stmt FROM @query;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- Add indexes for better performance (these will skip if already exist)
ALTER TABLE suppliers ADD INDEX idx_supplier_name (name);
ALTER TABLE suppliers ADD INDEX idx_supplier_email (email);
ALTER TABLE purchase_orders ADD INDEX idx_po_supplier (supplier_id);
ALTER TABLE purchase_orders ADD INDEX idx_po_toy (toy_id);
ALTER TABLE purchase_orders ADD INDEX idx_po_status (status);
ALTER TABLE purchase_orders ADD INDEX idx_po_created_by (created_by);
ALTER TABLE purchase_orders ADD INDEX idx_po_order_date (order_date);
ALTER TABLE purchase_orders ADD INDEX idx_po_composite_supplier_status (supplier_id, status);
ALTER TABLE purchase_orders ADD INDEX idx_po_composite_toy_status (toy_id, status);

-- Verify changes
DESCRIBE suppliers;
DESCRIBE purchase_orders;

SELECT 'Suppliers table updated successfully' AS status;
SELECT 'Purchase Orders table updated successfully' AS status;
