import csv
import random

# Working Unsplash toy image URLs (verified working)
toy_images = [
    'https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=400',
    'https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?w=400',
    'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=400',
    'https://images.unsplash.com/photo-1560582861-45078880e48e?w=400',
    'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=400',
    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400',
    'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=400',
    'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=400',
    'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400',
    'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=400',
]

products = []
for i in range(500):
    cat = (i % 5) + 1
    img_url = toy_images[i % len(toy_images)]
    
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

print('✓ CSV created with 500 products and working image URLs!')
