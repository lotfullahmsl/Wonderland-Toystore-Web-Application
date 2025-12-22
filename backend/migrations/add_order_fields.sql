-- ============================================================
-- Migration: Add additional fields to orders table
-- Date: 2024-12-14
-- Description: Add subtotal, promo_discount, loyalty_discount, 
--              promo_code_used, loyalty_points_earned to orders table
-- ============================================================

-- Select your database
USE wonderland_toystore;

-- Check if columns already exist and show current structure
SELECT '📋 Current orders table structure:' as Info;
DESCRIBE orders;

-- Verify all required columns exist
SELECT 
    COLUMN_NAME as 'Column Name', 
    DATA_TYPE as 'Data Type', 
    IS_NULLABLE as 'Nullable', 
    COLUMN_DEFAULT as 'Default Value'
FROM INFORMATION_SCHEMA.COLUMNS
WHERE TABLE_SCHEMA = 'wonderland_toystore' 
AND TABLE_NAME = 'orders'
ORDER BY ORDINAL_POSITION;

-- Check if the new columns exist
SELECT 
    CASE 
        WHEN COUNT(*) = 5 THEN '✅ All required columns exist!'
        ELSE '⚠️ Some columns are missing'
    END as 'Migration Status',
    COUNT(*) as 'Columns Found'
FROM INFORMATION_SCHEMA.COLUMNS
WHERE TABLE_SCHEMA = 'wonderland_toystore' 
AND TABLE_NAME = 'orders'
AND COLUMN_NAME IN ('subtotal', 'promo_discount', 'loyalty_discount', 'promo_code_used', 'loyalty_points_earned');

-- Show sample order data
SELECT '📦 Sample order data:' as Info;
SELECT 
    order_id,
    user_id,
    total_amount,
    subtotal,
    promo_discount,
    promo_code_used,
    status,
    created_at
FROM orders
ORDER BY created_at DESC
LIMIT 5;
