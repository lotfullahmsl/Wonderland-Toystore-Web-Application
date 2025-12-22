-- Check if loyalty_points table exists and show structure
USE wonderland_toystore;

-- Show table structure
DESCRIBE loyalty_points;

-- Check if any loyalty accounts exist
SELECT 
    COUNT(*) as 'Total Loyalty Accounts',
    SUM(total_points) as 'Total Points in System',
    COUNT(CASE WHEN tier = 'bronze' THEN 1 END) as 'Bronze Users',
    COUNT(CASE WHEN tier = 'silver' THEN 1 END) as 'Silver Users',
    COUNT(CASE WHEN tier = 'gold' THEN 1 END) as 'Gold Users'
FROM loyalty_points;

-- Show all loyalty accounts
SELECT 
    loyalty_id,
    user_id,
    total_points,
    points_earned,
    points_redeemed,
    tier,
    created_at
FROM loyalty_points
ORDER BY created_at DESC;

-- Check which users DON'T have loyalty accounts
SELECT 
    u.user_id,
    u.name,
    u.email,
    'NO LOYALTY ACCOUNT' as status
FROM users u
LEFT JOIN loyalty_points lp ON u.user_id = lp.user_id
WHERE lp.loyalty_id IS NULL;
