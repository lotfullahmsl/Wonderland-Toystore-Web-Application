"""
Delete imported toys from the database (toy_id >= 10)
This keeps your original toys (IDs 1-9) and removes only the imported ones
"""
import mysql.connector
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

def delete_imported_toys():
    """Delete toys with toy_id >= 10 from the database"""
    
    print("=" * 60)
    print("🗑️  DELETE IMPORTED TOYS (ID >= 10)")
    print("=" * 60)
    
    try:
        # Connect to database
        print("\n📊 Connecting to database...")
        conn = mysql.connector.connect(
            host=os.getenv('DB_HOST', 'localhost'),
            user=os.getenv('DB_USER', 'root'),
            password=os.getenv('DB_PASSWORD', ''),
            database=os.getenv('DB_NAME', 'wonderland_toystore')
        )
        cursor = conn.cursor()
        print("✓ Database connected successfully!")
        
        # Count toys to be deleted
        cursor.execute("SELECT COUNT(*) FROM toys WHERE toy_id >= 10")
        count_to_delete = cursor.fetchone()[0]
        
        # Count toys to keep
        cursor.execute("SELECT COUNT(*) FROM toys WHERE toy_id < 10")
        count_to_keep = cursor.fetchone()[0]
        
        print(f"\n📦 Toys to keep (ID 1-9): {count_to_keep}")
        print(f"�️   Toys to delete (ID >= 10): {count_to_delete}")
        
        if count_to_delete == 0:
            print("\n✓ No imported toys to delete!")
            cursor.close()
            conn.close()
            return
        
        confirm = input(f"\nDelete {count_to_delete} imported toys? (type 'YES' to confirm): ")
        
        if confirm != 'YES':
            print("❌ Operation cancelled.")
            cursor.close()
            conn.close()
            return
        
        # Delete imported toys
        print("\n🗑️  Deleting related records first...")
        
        # Count related records
        cursor.execute("SELECT COUNT(*) FROM cart WHERE toy_id >= 10")
        cart_items = cursor.fetchone()[0]
        
        cursor.execute("SELECT COUNT(*) FROM order_items WHERE toy_id >= 10")
        order_items = cursor.fetchone()[0]
        
        cursor.execute("SELECT COUNT(*) FROM reviews WHERE toy_id >= 10")
        reviews = cursor.fetchone()[0]
        
        print(f"   • Cart items: {cart_items}")
        print(f"   • Order items: {order_items}")
        print(f"   • Reviews: {reviews}")
        
        # Delete related records
        if cart_items > 0:
            cursor.execute("DELETE FROM cart WHERE toy_id >= 10")
            print(f"   ✓ Deleted {cart_items} cart items")
        
        if order_items > 0:
            cursor.execute("DELETE FROM order_items WHERE toy_id >= 10")
            print(f"   ✓ Deleted {order_items} order items")
        
        if reviews > 0:
            cursor.execute("DELETE FROM reviews WHERE toy_id >= 10")
            print(f"   ✓ Deleted {reviews} reviews")
        
        # Now delete the toys
        print("\n🗑️  Deleting imported toys...")
        cursor.execute("DELETE FROM toys WHERE toy_id >= 10")
        conn.commit()
        
        # Verify deletion
        cursor.execute("SELECT COUNT(*) FROM toys")
        count_after = cursor.fetchone()[0]
        
        print("\n" + "=" * 60)
        print("✅ DELETION COMPLETE!")
        print("=" * 60)
        print(f"Toys deleted: {count_to_delete}")
        print(f"Remaining toys: {count_after}")
        print("=" * 60)
        
        # Close connection
        cursor.close()
        conn.close()
        print("\n✓ Database connection closed")
        
    except mysql.connector.Error as err:
        print(f"\n❌ Database Error: {err}")
    except Exception as e:
        print(f"\n❌ Error: {str(e)}")

if __name__ == "__main__":
    print("\n🎁 Wonderland Toystore - Delete Imported Toys\n")
    delete_imported_toys()
    print("\n✅ Process completed!\n")
