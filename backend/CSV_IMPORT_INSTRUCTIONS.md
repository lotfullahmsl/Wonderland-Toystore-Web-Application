# CSV Import Instructions

## How to Import Products from CSV

### Option 1: Using the Admin Panel (Recommended)
1. Login as admin
2. Go to Inventory page
3. Click "Import from CSV" button
4. Select your CSV file
5. Click "Upload and Import"
6. Wait for the import to complete

### Option 2: Using Python Script
```bash
cd backend
python import_products_from_csv.py
```

## CSV Format

Your CSV file must have these columns:
- `name` (required) - Product name
- `description` (required) - Product description
- `price` (required) - Price in dollars (e.g., 24.99)
- `stock_quantity` (required) - Number of items in stock
- `category_id` (required) - Category ID (1-5)
  - 1 = Baby Care
  - 2 = Toys & Games
  - 3 = Art & Craft
  - 4 = Ride Ons
  - 5 = Furniture
- `age_group` (required) - Age range (e.g., "3-5", "6-8", "0-2")
- `brand` (required) - Brand name
- `image_url` (optional) - Product image URL
- `average_rating` (optional) - Rating 0-5
- `review_count` (optional) - Number of reviews

## Example CSV Row

```csv
name,description,price,stock_quantity,category_id,age_group,brand,image_url,average_rating,review_count
LEGO Classic Set,Creative building blocks for endless fun,29.99,50,2,6-8,LEGO,https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=400,4.7,156
```

## Sample CSV File

A sample CSV file with 500 products is included: `sample_products.csv`

## Validation Rules

- Price must be greater than 0
- Stock quantity cannot be negative
- Category ID must be 1-5
- Average rating must be 0-5
- Review count cannot be negative
- All required fields must be filled

## Troubleshooting

If import fails:
1. Check CSV format matches the template
2. Ensure all required columns are present
3. Verify data types are correct
4. Check for special characters in product names
5. Make sure category IDs are valid (1-5)
