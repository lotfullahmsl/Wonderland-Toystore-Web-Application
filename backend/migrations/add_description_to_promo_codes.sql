-- Add description column to promo_codes table
-- Run this migration to add description field

ALTER TABLE promo_codes 
ADD COLUMN description VARCHAR(255) NULL AFTER discount_percentage;

-- Update existing records with default descriptions
UPDATE promo_codes 
SET description = CONCAT('Get ', discount_percentage, '% off on selected items!')
WHERE description IS NULL;
