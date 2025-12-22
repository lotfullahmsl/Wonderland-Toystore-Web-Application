-- Verification script for suppliers and purchase_orders tables
-- Run this to check if tables exist and their structure

-- Check suppliers table structure
DESCRIBE suppliers;

-- Check purchase_orders table structure
DESCRIBE purchase_orders;

-- Count existing records
SELECT 'Suppliers count:' AS info, COUNT(*) AS count FROM suppliers;
SELECT 'Purchase Orders count:' AS info, COUNT(*) AS count FROM purchase_orders;

-- Show sample data
SELECT * FROM suppliers LIMIT 5;
SELECT * FROM purchase_orders LIMIT 5;
