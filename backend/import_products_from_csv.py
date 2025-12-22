"""
Import Products from CSV to Database
Wonderland Toystore - Bulk Product Import Tool

Usage:
    python import_products_from_csv.py

This script reads products from 'sample_products.csv' and imports them into the database.
"""

import csv
import mysql.connector
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

def get_db_connection():
    """Create database connection"""
    return mysql.connector.connect(
        host=os.getenv('DB_HOST', 'localhost'),
        user=os.getenv('DB_USER', 'root'),
        password=os.getenv('DB_PASSWORD', ''),
        database=os.getenv('DB_NAME', 'wonderland_toystore')
    )

def validate_csv_row(row, row_num):
    """Validate a single CSV row"""
    errors = []
    
    # Required fields
    required_fields = ['name', 'description', 'price', 'stock_quantity', 'category_id', 'age_group', 'brand']
    for field in required_fields:
        if not row.get(field) or str(row.get(field)).strip() == '':
            errors.append(f"Missing required field: {field}")
    
    # Validate price
    try:
        price = float(row.get('price', 0))
        if price <= 0:
            errors.append("Price must be greater than 0")
    except ValueError:
        errors.append("Invalid price format")
    
    # Validate stock_quantity
    try:
        stock = int(row.get('stock_quantity', 0))
        if stock < 0:
            errors.append("Stock quantity cannot be negative")
    except ValueError:
        errors.append("Invalid stock quantity format")
    
    # Validate category_id
    try:
        category_id = int(row.get('category_id', 0))
        if category_id not in [1, 2, 3, 4, 5]:
            errors.append("Category ID must be between 1 and 5")
    except ValueError:
        errors.append("Invalid category ID format")
    
    # Validate average_rating
    if row.get('average_rating'):
        try:
            rating = float(row.get('average_rating', 0))
            if rating < 0 or rating > 5:
                errors.append("Average rating must be between 0 and 5")
        except ValueError:
            errors.append("Invalid average rating format")
    
    # Validate review_count
    if row.get('review_count'):
        try:
            review_count = int(row.get('review_count', 0))
            if review_count < 0:
                errors.append("Review count cannot be negative")
        except ValueError:
            errors.append("Invalid review count format")
    
    return errors

def import_products_from_csv(csv_file='sample_products.csv'):
    """Import products from CSV file to database"""
    
    print("=" * 60)
    print("WONDERLAND TOYSTORE - CSV PRODUCT IMPORT")
    print("=" * 60)
    
    try:
        # Connect to database
        print("\n📊 Connecting to database...")
        conn = get_db_connection()
        cursor = conn.cursor()
        print("✓ Database connected successfully!")
        
        # Read CSV file
        print(f"\n📁 Reading CSV file: {csv_file}")
        
        if not os.path.exists(csv_file):
            print(f"❌ Error: File '{csv_file}' not found!")
            print(f"   Please make sure the CSV file is in the same directory.")
            return
        
        with open(csv_file, 'r', encoding='utf-8') as file:
            csv_reader = csv.DictReader(file)
            products = list(csv_reader)
        
        # Validate CSV structure
        print(f"\n🔍 Validating CSV structure...")
        required_columns = ['name', 'description', 'price', 'stock_quantity', 'category_id', 'age_group', 'brand']
        if not products:
            print("❌ Error: CSV file is empty!")
            return
        
        missing_columns = [col for col in required_columns if col not in products[0].keys()]
        if missing_columns:
            print(f"❌ Error: Missing required columns: {', '.join(missing_columns)}")
            return
        
        print(f"✓ CSV structure is valid")
        
        # Validate each row
        print(f"\n🔍 Validating {len(products)} products...")
        validation_errors = []
        for idx, product in enumerate(products, 1):
            errors = validate_csv_row(product, idx)
            if errors:
                validation_errors.append(f"Row {idx} ({product.get('name', 'Unknown')}): {'; '.join(errors)}")
        
        if validation_errors:
            print(f"\n❌ Validation failed! Found {len(validation_errors)} errors:")
            for error in validation_errors[:10]:  # Show first 10 errors
                print(f"   • {error}")
            if len(validation_errors) > 10:
                print(f"   ... and {len(validation_errors) - 10} more errors")
            return
        
        print(f"✓ All products validated successfully")
        
        # Prepare SQL query
        insert_query = """
        INSERT INTO toys (name, description, price, stock_quantity, category_id, 
                         age_group, brand, image_url, average_rating, review_count)
        VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
        """
        
        # Import products
        print("\n🚀 Importing products...")
        imported_count = 0
        skipped_count = 0
        
        for idx, product in enumerate(products, 1):
            try:
                # Prepare data
                data = (
                    product['name'],
                    product['description'],
                    float(product['price']),
                    int(product['stock_quantity']),
                    int(product['category_id']),
                    product['age_group'],
                    product['brand'],
                    product['image_url'],
                    float(product.get('average_rating', 0.0)),
                    int(product.get('review_count', 0))
                )
                
                # Insert into database
                cursor.execute(insert_query, data)
                imported_count += 1
                
                # Show progress every 50 products
                if idx % 50 == 0:
                    print(f"   Progress: {idx}/{len(products)} products processed...")
                
            except Exception as e:
                skipped_count += 1
                print(f"   ⚠️  Skipped product '{product.get('name', 'Unknown')}': {str(e)}")
        
        # Commit changes
        conn.commit()
        
        # Show results
        print("\n" + "=" * 60)
        print("IMPORT COMPLETED!")
        print("=" * 60)
        print(f"✓ Successfully imported: {imported_count} products")
        if skipped_count > 0:
            print(f"⚠️  Skipped: {skipped_count} products")
        print(f"📊 Total in CSV: {len(products)} products")
        print("=" * 60)
        
        # Close connection
        cursor.close()
        conn.close()
        print("\n✓ Database connection closed")
        
    except mysql.connector.Error as err:
        print(f"\n❌ Database Error: {err}")
    except Exception as e:
        print(f"\n❌ Error: {str(e)}")

def verify_import():
    """Verify the import by counting products in database"""
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        
        # Count total products
        cursor.execute("SELECT COUNT(*) FROM toys")
        total = cursor.fetchone()[0]
        
        # Count by category
        cursor.execute("""
            SELECT c.name, COUNT(t.toy_id) 
            FROM categories c 
            LEFT JOIN toys t ON c.category_id = t.category_id 
            GROUP BY c.category_id, c.name
        """)
        categories = cursor.fetchall()
        
        print("\n" + "=" * 60)
        print("DATABASE VERIFICATION")
        print("=" * 60)
        print(f"\n📊 Total Products in Database: {total}")
        print("\n📦 Products by Category:")
        for cat_name, count in categories:
            print(f"   • {cat_name}: {count} products")
        print("=" * 60)
        
        cursor.close()
        conn.close()
        
    except Exception as e:
        print(f"❌ Verification Error: {str(e)}")

if __name__ == "__main__":
    print("\n🎁 Starting product import process...\n")
    
    # Import products
    import_products_from_csv('sample_products.csv')
    
    # Verify import
    verify_import()
    
    print("\n✅ Import process completed!")
    print("You can now view the products in your application.\n")
