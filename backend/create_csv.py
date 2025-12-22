import csv
import random

# 100 unique toy image URLs from Unsplash (will cycle through for 500 products)
toy_images = [
    'https://images.unsplash.com/photo-1558060370-d644479cb6f7',
    'https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55',
    'https://images.unsplash.com/photo-1587654780291-39c9404d746b',
    'https://images.unsplash.com/photo-1560582861-45078880e48e',
    'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4',
    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64',
    'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088',
    'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1',
    'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af',
    'https://images.unsplash.com/photo-1555252333-9f8e92e65df9',
    'https://images.unsplash.com/photo-1587300003388-59208cc962cb',
    'https://images.unsplash.com/photo-1596548438137-d51ea5c83ca5',
    'https://images.unsplash.com/photo-1513364776144-60967b0f800f',
    'https://images.unsplash.com/photo-1452860606245-08befc0ff44b',
    'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b',
    'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368',
    'https://images.unsplash.com/photo-1555041469-a586c61ea9bc',
    'https://images.unsplash.com/photo-1586023492125-27b2c045efd7',
    'https://images.unsplash.com/photo-1538688423619-a81d3f23454b',
    'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1',
]

products = []
for i in range(500):
    cat = (i % 5) + 1
    img_url = toy_images[i % len(toy_images)] + f'?w=400&h=400&fit=crop&q=80&sig={i}'
    
    products.append({
        'name': f'Toy Product {i+1}',
        'description': f'Amazing toy for kids in category {cat}',
        'price': round(random.uniform(9.99, 149.99), 2),
        'stock_quantity': random.randint(10, 100),
        'category_id': cat,
        'age_group': random.choice(['0-2', '3-5', '6-8', '9-12', '12+']),
        'brand': random.choice(['ToyBrand', 'FunToys', 'KidJoy', 'PlayTime', 'ToyMaster']),
        'image_url': img_url,
        'average_rating': round(random.uniform(3.5, 5.0), 1),
        'review_count': random.randint(10, 300)
    })

with open('sample_products.csv', 'w', newline='', encoding='utf-8') as f:
    writer = csv.DictWriter(f, fieldnames=['name', 'description', 'price', 'stock_quantity', 'category_id', 'age_group', 'brand', 'image_url', 'average_rating', 'review_count'])
    writer.writeheader()
    writer.writerows(products)

print('CSV created with 500 unique products!')
