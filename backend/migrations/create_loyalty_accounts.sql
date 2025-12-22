-- Migration: Create loyalty accounts for existing users
-- Date: 2024-12-14
-- Description: Initialize loyalty accounts for all users who don't have one

USE wonderland_toystore;

-- Create loyalty accounts for users who don't have one
INSERT INTO loyalty_points (user_id, total_points, points_earned, points_redeemed, tier, tier_updated_at, created_at, updated_at)
SELECT 
    u.user_id,
    0 as total_points,
    0 as points_earned,
    0 as points_redeemed,
    'bronze' as tier,
    NOW() as tier_updated_at,
    NOW() as created_at,
    NOW() as updated_at
FROM users u
LEFT JOIN loyalty_points lp ON u.user_id = lp.user_id
WHERE lp.loyalty_id IS NULL;

-- Show results
SELECT 
    '✅ Loyalty accounts created!' as Status,
    COUNT(*) as 'Total Accounts'
FROM loyalty_points;

-- Show all loyalty accounts
SELECT 
    lp.loyalty_id,
    lp.user_id,
    u.name as user_name,
    u.email,
    lp.total_points,
    lp.tier,
    lp.created_at
FROM loyalty_points lp
JOIN users u ON lp.user_id = u.user_id
ORDER BY lp.created_at DESC;
