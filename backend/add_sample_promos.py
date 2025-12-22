"""
Add sample promotional codes to database
Run this script to populate the promo_codes table with test data
"""
from app import create_app, db
from app.models.promo_code import PromoCode
from datetime import datetime, timedelta

def add_sample_promos():
    """Add sample promotional codes with descriptions and category IDs"""
    app = create_app()
    
    with app.app_context():
        # Clear existing promos
        PromoCode.query.delete()
        
        # Sample promo codes with realistic data, descriptions, and category IDs
        # Category IDs: 1=Baby Care, 2=Toys & Games, 3=Art & Craft, 4=Ride Ons, 5=Furniture
        promos = [
            {
                'code': 'BABYCARE20',
                'discount_percentage': 20,
                'description': 'Get 20% off on all baby care essentials! Perfect for new parents.',
                'category_id': 1,  # Baby Care
                'expiry_date': datetime.now() + timedelta(days=60),
                'max_uses': 200,
                'current_uses': 45
            },
            {
                'code': 'TOYS25',
                'discount_percentage': 25,
                'description': 'Save 25% on amazing toys and games for kids of all ages!',
                'category_id': 2,  # Toys & Games
                'expiry_date': datetime.now() + timedelta(days=45),
                'max_uses': 300,
                'current_uses': 128
            },
            {
                'code': 'ARTCRAFT30',
                'discount_percentage': 30,
                'description': 'Huge 30% discount on art and craft supplies! Unleash creativity.',
                'category_id': 3,  # Art & Craft
                'expiry_date': datetime.now() + timedelta(days=30),
                'max_uses': 150,
                'current_uses': 67
            },
            {
                'code': 'RIDEON15',
                'discount_percentage': 15,
                'description': 'Special 15% off on ride-on toys and scooters for outdoor fun!',
                'category_id': 4,  # Ride Ons
                'expiry_date': datetime.now() + timedelta(days=50),
                'max_uses': 100,
                'current_uses': 34
            },
            {
                'code': 'FURNITURE20',
                'discount_percentage': 20,
                'description': 'Save 20% on kids furniture! Create the perfect play space.',
                'category_id': 5,  # Furniture
                'expiry_date': datetime.now() + timedelta(days=90),
                'max_uses': 80,
                'current_uses': 23
            },
            {
                'code': 'TOYLAND35',
                'discount_percentage': 35,
                'description': 'Exclusive 35% discount on toys! Limited time mega sale.',
                'category_id': 2,  # Toys & Games
                'expiry_date': datetime.now() + timedelta(days=14),
                'max_uses': 250,
                'current_uses': 189
            },
            {
                'code': 'CREATIVE40',
                'discount_percentage': 40,
                'description': 'Flash sale! 40% off on art supplies. Hurry, ends soon!',
                'category_id': 3,  # Art & Craft
                'expiry_date': datetime.now() + timedelta(days=7),
                'max_uses': 100,
                'current_uses': 89
            },
            {
                'code': 'NEWBORN30',
                'discount_percentage': 30,
                'description': 'Welcome baby! 30% off on baby care products for new parents.',
                'category_id': 1,  # Baby Care
                'expiry_date': datetime.now() + timedelta(days=75),
                'max_uses': 180,
                'current_uses': 98
            },
            {
                'code': 'OUTDOOR20',
                'discount_percentage': 20,
                'description': 'Get 20% off on outdoor ride-on toys! Perfect for summer fun.',
                'category_id': 4,  # Ride Ons
                'expiry_date': datetime.now() + timedelta(days=35),
                'max_uses': 90,
                'current_uses': 45
            },
            {
                'code': 'KIDSROOM25',
                'discount_percentage': 25,
                'description': 'Save 25% on kids furniture! Transform their room today.',
                'category_id': 5,  # Furniture
                'expiry_date': datetime.now() + timedelta(days=60),
                'max_uses': 70,
                'current_uses': 34
            },
            {
                'code': 'PLAYTIME18',
                'discount_percentage': 18,
                'description': 'Special discount on baby care items! Stock up on essentials.',
                'category_id': 1,  # Baby Care
                'expiry_date': datetime.now() + timedelta(days=55),
                'max_uses': 150,
                'current_uses': 67
            },
            {
                'code': 'FUNZONE22',
                'discount_percentage': 22,
                'description': 'Get 22% off on art and craft supplies! Perfect for creative kids.',
                'category_id': 3,  # Art & Craft
                'expiry_date': datetime.now() + timedelta(days=40),
                'max_uses': 120,
                'current_uses': 56
            },
            # Expired promos
            {
                'code': 'EXPIRED50',
                'discount_percentage': 50,
                'description': 'Black Friday mega sale - 50% off everything!',
                'category_id': 2,  # Toys & Games
                'expiry_date': datetime.now() - timedelta(days=30),
                'max_uses': 500,
                'current_uses': 500
            },
            {
                'code': 'CYBER45',
                'discount_percentage': 45,
                'description': 'Cyber Monday special - 45% discount on selected items.',
                'category_id': 3,  # Art & Craft
                'expiry_date': datetime.now() - timedelta(days=20),
                'max_uses': 300,
                'current_uses': 287
            }
        ]
        
        # Add to database
        for promo_data in promos:
            promo = PromoCode(**promo_data)
            db.session.add(promo)
        
        db.session.commit()
        print(f"✓ Added {len(promos)} promotional codes to database")
        print("\n📋 Active Promo Codes by Category:")
        active_count = 0
        
        categories = {
            1: 'Baby Care',
            2: 'Toys & Games',
            3: 'Art & Craft',
            4: 'Ride Ons',
            5: 'Furniture'
        }
        
        for cat_id, cat_name in categories.items():
            cat_promos = [p for p in promos if p['category_id'] == cat_id and p['expiry_date'] > datetime.now()]
            if cat_promos:
                print(f"\n  {cat_name}:")
                for promo in cat_promos:
                    print(f"    ✓ {promo['code']}: {promo['discount_percentage']}% off (Expires: {promo['expiry_date'].strftime('%Y-%m-%d')})")
                    active_count += 1
        
        print(f"\n📊 Summary:")
        print(f"  - Total: {len(promos)} promo codes")
        print(f"  - Active: {active_count}")
        print(f"  - Expired: {len(promos) - active_count}")
        print(f"  - Categories covered: {len(categories)}")

if __name__ == '__main__':
    add_sample_promos()
