"""
Quick database setup script for Wonderland Toystore
Run this to create the database if it doesn't exist
"""
import pymysql
import os
from dotenv import load_dotenv

load_dotenv()

DB_HOST = os.getenv('DB_HOST', 'localhost')
DB_PORT = int(os.getenv('DB_PORT', '3306'))
DB_USER = os.getenv('DB_USER', 'root')
DB_PASSWORD = os.getenv('DB_PASSWORD', '')
DB_NAME = os.getenv('DB_NAME', 'wonderland_toystore')

print("🔧 Setting up Wonderland Toystore Database...")
print(f"Host: {DB_HOST}")
print(f"User: {DB_USER}")
print(f"Database: {DB_NAME}")

try:
    # Connect to MySQL server (without specifying database)
    connection = pymysql.connect(
        host=DB_HOST,
        port=DB_PORT,
        user=DB_USER,
        password=DB_PASSWORD
    )
    
    cursor = connection.cursor()
    
    # Create database if it doesn't exist
    cursor.execute(f"CREATE DATABASE IF NOT EXISTS {DB_NAME}")
    print(f"✅ Database '{DB_NAME}' created successfully!")
    
    # Show existing databases
    cursor.execute("SHOW DATABASES")
    databases = cursor.fetchall()
    print("\n📊 Available databases:")
    for db in databases:
        print(f"  - {db[0]}")
    
    cursor.close()
    connection.close()
    
    print("\n✨ Setup complete! You can now run: python run.py")
    
except pymysql.err.OperationalError as e:
    print(f"\n❌ Error: {e}")
    print("\n💡 Possible solutions:")
    print("1. Make sure MySQL is running")
    print("2. Check your DB_PASSWORD in .env file")
    print("3. Verify MySQL credentials")
    print("\nIf MySQL has no password, make sure DB_PASSWORD is empty in .env")
    
except Exception as e:
    print(f"\n❌ Unexpected error: {e}")
