-- Migration: Add preferred_supplier_id to toys table
-- Date: December 14, 2025
-- Purpose: Link toys to their preferred/default supplier for easier PO creation

-- Add preferred_supplier_id column to toys table
ALTER TABLE toys 
ADD COLUMN preferred_supplier_id INT NULL AFTER stock;

-- Add foreign key constraint
ALTER TABLE toys 
ADD CONSTRAINT fk_toys_preferred_supplier 
FOREIGN KEY (preferred_supplier_id) 
REFERENCES suppliers(supplier_id) 
ON DELETE SET NULL 
ON UPDATE CASCADE;

-- Add index for performance
ALTER TABLE toys 
ADD INDEX idx_preferred_supplier (preferred_supplier_id);

-- Verify the change
DESCRIBE toys;

SELECT 'preferred_supplier_id column added successfully to toys table' AS status;

-- Show sample data
SELECT toy_id, name, stock, preferred_supplier_id 
FROM toys 
LIMIT 5;
