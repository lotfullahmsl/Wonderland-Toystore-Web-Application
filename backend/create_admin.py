"""
Create an admin user for Wonderland Toystore
Run this script to create a default admin account
"""
import pymysql
import bcrypt
import os
from dotenv import load_dotenv

load_dotenv()

DB_HOST = os.getenv('DB_HOST', 'localhost')
DB_PORT = int(os.getenv('DB_PORT', '3306'))
DB_USER = os.getenv('DB_USER', 'root')
DB_PASSWORD = os.getenv('DB_PASSWORD', '')
DB_NAME = os.getenv('DB_NAME', 'wonderland_toystore')

# Admin credentials
ADMIN_EMAIL = 'admin@wonderland.com'
ADMIN_PASSWORD = 'Admin123'
ADMIN_NAME = 'Admin User'

print("🔧 Creating Admin User for Wonderland Toystore...")
print(f"Email: {ADMIN_EMAIL}")
print(f"Password: {ADMIN_PASSWORD}")
print(f"Name: {ADMIN_NAME}")

try:
    # Connect to database
    connection = pymysql.connect(
        host=DB_HOST,
        port=DB_PORT,
        user=DB_USER,
        password=DB_PASSWORD,
        database=DB_NAME
    )
    
    cursor = connection.cursor()
    
    # Check if admin already exists
    cursor.execute("SELECT user_id FROM users WHERE email = %s", (ADMIN_EMAIL,))
    existing_admin = cursor.fetchone()
    
    if existing_admin:
        print(f"\n⚠️  Admin user already exists with email: {ADMIN_EMAIL}")
        print("Updating to admin role...")
        cursor.execute("UPDATE users SET role = 'admin' WHERE email = %s", (ADMIN_EMAIL,))
        connection.commit()
        print("✅ User updated to admin role!")
    else:
        # Hash password
        hashed_password = bcrypt.hashpw(ADMIN_PASSWORD.encode('utf-8'), bcrypt.gensalt())
        
        # Insert admin user
        cursor.execute("""
            INSERT INTO users (email, password, name, role)
            VALUES (%s, %s, %s, 'admin')
        """, (ADMIN_EMAIL, hashed_password.decode('utf-8'), ADMIN_NAME))
        
        connection.commit()
        print("\n✅ Admin user created successfully!")
    
    print("\n📝 Login Credentials:")
    print(f"   Email: {ADMIN_EMAIL}")
    print(f"   Password: {ADMIN_PASSWORD}")
    print("\n🚀 You can now login at: http://localhost:5173/login")
    
    cursor.close()
    connection.close()
    
except pymysql.err.OperationalError as e:
    print(f"\n❌ Database Error: {e}")
    print("\n💡 Make sure:")
    print("1. MySQL is running")
    print("2. Database exists (run: python setup_database.py)")
    print("3. Credentials in .env are correct")
    
except Exception as e:
    print(f"\n❌ Error: {e}")
