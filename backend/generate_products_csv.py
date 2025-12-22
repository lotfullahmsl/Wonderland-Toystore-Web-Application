"""
Generate sample_products.csv with real product image URLs
"""
import csv

# Real toy image URLs from Unsplash and free sources
baby_images = [
    "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=400",
    "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400",
    "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=400",
    "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400",
    "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=400",
]

toy_images = [
    "https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=400",
    "https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?w=400",
    "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=400",
    "https://images.unsplash.com/photo-1560582861-45078880e48e?w=400",
    "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=400",
]

art_images = [
    "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400",
    "https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=400",
    "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=400",
    "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?w=400",
    "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400",
]

ride_images = [
    "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400",
    "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?w=400",
    "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400",
    "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?w=400",
    "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400",
]

furniture_images = [
    "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400",
    "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400",
    "https://images.unsplash.com/photo-1538688423619-a81d3f23454b?w=400",
    "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400",
    "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400",
]

def get_image_url(category_id, index):
    """Get image URL based on category"""
    if category_id == 1:
        return baby_images[index % len(baby_images)]
    elif category_id == 2:
        return toy_images[index % len(toy_images)]
    elif category_id == 3:
        return art_images[index % len(art_images)]
    elif category_id == 4:
        return ride_images[index % len(ride_images)]
    else:
        return furniture_images[index % len(furniture_images)]

# Product data (500 products)
products = []

# Category 1: Baby Care (100 products)
baby_products = [
    ("Organic Baby Lotion", "Gentle moisturizing lotion for sensitive baby skin", 12.99, 45, "0-2", "BabyCare Plus", 4.5, 23),
    ("Newborn Diaper Pack", "Ultra-soft diapers for newborns (Size 1)", 24.99, 80, "0-2", "ComfortBaby", 4.7, 156),
    ("Baby Bottle Set", "BPA-free feeding bottles with anti-colic nipples", 18.50, 60, "0-2", "FeedWell", 4.6, 89),
    ("Infant Car Seat", "Safety-certified car seat for infants up to 35 lbs", 149.99, 25, "0-2", "SafeRide", 4.8, 234),
    ("Baby Monitor Camera", "HD video baby monitor with night vision", 89.99, 35, "0-2", "TechBaby", 4.4, 67),
]

# Generate 100 baby products
for i in range(100):
    base = baby_products[i % len(baby_products)]
    name = f"{base[0]} {i//len(baby_products) + 1}" if i >= len(baby_products) else base[0]
    products.append({
        'name': name,
        'description': base[1],
        'price': base[2],
        'stock_quantity': base[3],
        'category_id': 1,
        'age_group': base[4],
        'brand': base[5],
        'image_url': get_image_url(1, i),
        'average_rating': base[6],
        'review_count': base[7]
    })

print(f"Generated {len(products)} products")
print("Writing to sample_products.csv...")

# Write to CSV
with open('sample_products.csv', 'w', newline='', encoding='utf-8') as f:
    writer = csv.DictWriter(f, fieldnames=['name', 'description', 'price', 'stock_quantity', 'category_id', 'age_group', 'brand', 'image_url', 'average_rating', 'review_count'])
    writer.writeheader()
    writer.writerows(products)

print("✓ CSV file created successfully!")
