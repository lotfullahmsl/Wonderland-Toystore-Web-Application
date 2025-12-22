"""
Generate sample_products.csv with real working image URLs
Uses Unsplash for free, high-quality toy images
"""
import csv

# Real working Unsplash image URLs for toys
baby_images = [
    "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=400&q=80",  # Baby items
    "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400&q=80",  # Baby bottle
    "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=400&q=80",  # Baby products
    "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=400&q=80",  # Baby care
    "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&q=80",  # Baby items
]

toy_images = [
    "https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=400&q=80",  # Toy blocks
    "https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?w=400&q=80",  # Toy car
    "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=400&q=80",  # LEGO
    "https://images.unsplash.com/photo-1560582861-45078880e48e?w=400&q=80",  # Toys
    "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=400&q=80",  # Toy collection
    "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=400&q=80",  # Colorful toys
    "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80",  # Action figures
    "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=400&q=80",  # Board games
]

art_images = [
    "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400&q=80",  # Art supplies
    "https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=400&q=80",  # Painting
    "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=400&q=80",  # Crayons
    "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?w=400&q=80",  # Art materials
    "https://images.unsplash.com/photo-1596548438137-d51ea5c83ca5?w=400&q=80",  # Craft supplies
]

ride_images = [
    "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80",  # Bicycle
    "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?w=400&q=80",  # Ride-on toy
    "https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?w=400&q=80",  # Toy vehicle
    "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=400&q=80",  # Kids bike
    "https://images.unsplash.com/photo-1560582861-45078880e48e?w=400&q=80",  # Scooter
]

furniture_images = [
    "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80",  # Kids furniture
    "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&q=80",  # Kids room
    "https://images.unsplash.com/photo-1538688423619-a81d3f23454b?w=400&q=80",  # Furniture
    "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400&q=80",  # Kids table
    "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=400&q=80",  # Storage
]

def get_image(category_id, index):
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

# Product templates for each category
products_data = {
    1: [  # Baby Care (100 products)
        ("Organic Baby Lotion", "Gentle moisturizing lotion for sensitive baby skin", 12.99, 45, "0-2", "BabyCare Plus", 4.5, 23),
        ("Newborn Diaper Pack", "Ultra-soft diapers for newborns Size 1", 24.99, 80, "0-2", "ComfortBaby", 4.7, 156),
        ("Baby Bottle Set", "BPA-free feeding bottles with anti-colic nipples", 18.50, 60, "0-2", "FeedWell", 4.6, 89),
        ("Infant Car Seat", "Safety-certified car seat for infants up to 35 lbs", 149.99, 25, "0-2", "SafeRide", 4.8, 234),
        ("Baby Monitor Camera", "HD video baby monitor with night vision", 89.99, 35, "0-2", "TechBaby", 4.4, 67),
        ("Soft Baby Blanket", "Hypoallergenic fleece blanket for babies", 15.99, 70, "0-2", "CozyBaby", 4.5, 45),
        ("Teething Toy Set", "Silicone teething rings for sore gums", 9.99, 95, "0-2", "TeethEase", 4.3, 78),
        ("Baby Shampoo", "Tear-free gentle shampoo for babies", 8.99, 100, "0-2", "BabyCare Plus", 4.6, 112),
        ("Nursing Pillow", "Ergonomic support pillow for breastfeeding", 29.99, 40, "0-2", "MomComfort", 4.7, 98),
        ("Baby Wipes Pack", "Sensitive skin wipes 6 pack bundle", 19.99, 85, "0-2", "ComfortBaby", 4.5, 145),
    ],
    2: [  # Toys & Games (100 products)
        ("Building Blocks Set", "Colorful wooden building blocks 100 pieces", 24.99, 65, "3-5", "BlockMaster", 4.6, 145),
        ("Remote Control Car", "Fast RC car with rechargeable battery", 34.99, 50, "6-8", "SpeedRacer", 4.7, 198),
        ("Puzzle Set", "Educational jigsaw puzzles 4 pack", 16.99, 75, "3-5", "BrainGames", 4.5, 112),
        ("Action Figure Set", "Superhero action figures 6 pack", 29.99, 60, "6-8", "HeroToys", 4.6, 167),
        ("Dollhouse", "Three-story wooden dollhouse with furniture", 89.99, 25, "3-5", "DreamHome", 4.8, 234),
        ("Board Game Collection", "Family board games bundle 3 games", 39.99, 45, "9-12", "GameNight", 4.7, 189),
        ("Stuffed Animal", "Giant plush teddy bear 36 inches", 44.99, 35, "3-5", "CuddleBuddy", 4.5, 156),
        ("LEGO Set", "Creative building set 500 pieces", 54.99, 40, "6-8", "LEGO", 4.8, 278),
        ("Play Kitchen", "Wooden play kitchen with accessories", 79.99, 20, "3-5", "PlayHome", 4.7, 201),
        ("Toy Train Set", "Electric train set with tracks and station", 64.99, 30, "6-8", "RailMaster", 4.6, 145),
    ],
    3: [  # Art & Craft (100 products)
        ("Painting Set", "Complete painting set with easel", 32.99, 55, "6-8", "ArtMaster", 4.6, 145),
        ("Coloring Book Bundle", "Coloring books with markers 5 pack", 14.99, 80, "3-5", "ColorFun", 4.5, 189),
        ("Clay Modeling Kit", "Air-dry clay with sculpting tools", 19.99, 65, "6-8", "ClayArt", 4.4, 112),
        ("Origami Paper Set", "Colorful origami paper 500 sheets", 12.99, 75, "9-12", "FoldMaster", 4.5, 98),
        ("Bead Jewelry Kit", "DIY jewelry making kit with beads", 24.99, 60, "6-8", "BeadCraft", 4.6, 167),
        ("Watercolor Paint Set", "Professional watercolor paints 24 colors", 21.99, 70, "9-12", "AquaArt", 4.5, 134),
        ("Craft Scissors Set", "Safety scissors for kids 6 pack", 11.99, 85, "3-5", "CutSafe", 4.4, 89),
        ("Glitter Glue Pack", "Sparkly glue bottles 12 colors", 13.99, 75, "3-5", "SparkleArt", 4.3, 123),
        ("Sticker Collection", "Themed sticker sheets 20 pack", 9.99, 90, "3-5", "StickerFun", 4.5, 178),
        ("Stamp Set", "Rubber stamps with ink pads 30 pieces", 18.99, 65, "3-5", "StampIt", 4.4, 112),
    ],
    4: [  # Ride Ons (100 products)
        ("Tricycle", "Classic red tricycle for toddlers", 79.99, 30, "3-5", "RideMaster", 4.7, 189),
        ("Balance Bike", "No-pedal balance bike", 89.99, 25, "3-5", "BalancePro", 4.8, 234),
        ("Kids Bicycle", "16-inch training wheel bicycle", 149.99, 20, "6-8", "BikeKids", 4.7, 267),
        ("Electric Scooter", "Battery-powered kids scooter", 199.99, 15, "9-12", "ScootElectric", 4.8, 312),
        ("Kick Scooter", "Adjustable height kick scooter", 64.99, 35, "6-8", "KickRide", 4.6, 178),
        ("Skateboard", "Beginner skateboard with safety pads", 54.99, 40, "9-12", "SkateBoard", 4.5, 156),
        ("Roller Skates", "Adjustable quad roller skates", 69.99, 32, "6-8", "RollSkate", 4.6, 201),
        ("Inline Skates", "Rollerblades with protective gear", 84.99, 28, "9-12", "InlineSkate", 4.7, 189),
        ("Hoverboard", "Self-balancing electric hoverboard", 249.99, 12, "12+", "HoverRide", 4.8, 278),
        ("Pedal Car", "Classic pedal-powered car", 129.99, 18, "3-5", "PedalDrive", 4.7, 145),
    ],
    5: [  # Furniture (100 products)
        ("Kids Table Set", "Wooden table with 2 chairs", 89.99, 25, "3-5", "FurnitureKids", 4.6, 178),
        ("Toy Storage Chest", "Large wooden toy chest", 79.99, 30, "3-5", "StoragePro", 4.5, 156),
        ("Kids Bookshelf", "Colorful 4-tier bookshelf", 69.99, 35, "3-5", "BookStore", 4.6, 145),
        ("Bean Bag Chair", "Soft bean bag chair for kids", 44.99, 50, "6-8", "ComfySeat", 4.5, 189),
        ("Kids Desk", "Study desk with storage drawers", 119.99, 20, "6-8", "StudyDesk", 4.7, 201),
        ("Kids Chair", "Ergonomic study chair", 64.99, 40, "6-8", "SitWell", 4.5, 134),
        ("Toy Organizer", "Multi-bin toy organizer", 54.99, 45, "3-5", "OrganizeIt", 4.6, 167),
        ("Kids Wardrobe", "Small wardrobe for children", 149.99, 18, "3-5", "WardrobePro", 4.7, 145),
        ("Kids Dresser", "3-drawer dresser for kids room", 129.99, 22, "3-5", "DresserKids", 4.6, 123),
        ("Nightstand", "Small bedside table", 39.99, 55, "3-5", "NightTable", 4.4, 112),
    ]
}

# Generate CSV
products = []
for category_id in range(1, 6):
    templates = products_data[category_id]
    for i in range(100):
        template = templates[i % len(templates)]
        suffix = f" {i//len(templates) + 1}" if i >= len(templates) else ""
        
        products.append({
            'name': template[0] + suffix,
            'description': template[1],
            'price': template[2],
            'stock_quantity': template[3],
            'category_id': category_id,
            'age_group': template[4],
            'brand': template[5],
            'image_url': get_image(category_id, i),
            'average_rating': template[6],
            'review_count': template[7]
        })

print(f"Generated {len(products)} products")
print("Writing to sample_products.csv...")

# Write to CSV
with open('sample_products.csv', 'w', newline='', encoding='utf-8') as f:
    writer = csv.DictWriter(f, fieldnames=['name', 'description', 'price', 'stock_quantity', 'category_id', 'age_group', 'brand', 'image_url', 'average_rating', 'review_count'])
    writer.writeheader()
    writer.writerows(products)

print("✓ CSV file created successfully with real Unsplash image URLs!")
print(f"Total products: {len(products)}")
print("Categories:")
print("  - Baby Care: 100 products")
print("  - Toys & Games: 100 products")
print("  - Art & Craft: 100 products")
print("  - Ride Ons: 100 products")
print("  - Furniture: 100 products")
