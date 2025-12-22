-- Add rating fields to toys table (if not exists)
-- These fields are auto-updated by triggers when reviews are added/updated/deleted

-- Check and add columns only if they don't exist
SET @dbname = DATABASE();
SET @tablename = 'toys';
SET @columnname1 = 'average_rating';
SET @columnname2 = 'review_count';

SET @preparedStatement = (SELECT IF(
  (
    SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS
    WHERE
      (table_name = @tablename)
      AND (table_schema = @dbname)
      AND (column_name = @columnname1)
  ) > 0,
  'SELECT 1',
  CONCAT('ALTER TABLE ', @tablename, ' ADD COLUMN ', @columnname1, ' DECIMAL(3,2) DEFAULT 0.00 NOT NULL')
));
PREPARE alterIfNotExists FROM @preparedStatement;
EXECUTE alterIfNotExists;
DEALLOCATE PREPARE alterIfNotExists;

SET @preparedStatement = (SELECT IF(
  (
    SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS
    WHERE
      (table_name = @tablename)
      AND (table_schema = @dbname)
      AND (column_name = @columnname2)
  ) > 0,
  'SELECT 1',
  CONCAT('ALTER TABLE ', @tablename, ' ADD COLUMN ', @columnname2, ' INT DEFAULT 0 NOT NULL')
));
PREPARE alterIfNotExists FROM @preparedStatement;
EXECUTE alterIfNotExists;
DEALLOCATE PREPARE alterIfNotExists;

-- Update existing toys with current review data
UPDATE toys t
LEFT JOIN (
    SELECT toy_id, 
           COALESCE(AVG(rating), 0) as avg_rating,
           COUNT(*) as review_cnt
    FROM reviews
    GROUP BY toy_id
) r ON t.toy_id = r.toy_id
SET t.average_rating = COALESCE(r.avg_rating, 0),
    t.review_count = COALESCE(r.review_cnt, 0);
