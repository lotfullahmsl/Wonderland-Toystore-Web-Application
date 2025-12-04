"""
Phase 2 Integration Tests - Inventory Management
Tests against actual MySQL database with running Flask app
"""
import pytest
import requests
import json

BASE_URL = "http://localhost:5000"

class TestPhase2Integration:
    """Integration tests for inventory management"""
    
    @classmethod
    def setup_class(cls):
        """Setup - ensure Flask app is running"""
        try:
            response = requests.get(f"{BASE_URL}/api/auth/me")
            print("✅ Flask app is running")
        except requests.exceptions.ConnectionError:
            pytest.skip("Flask app is not running. Start it with: python run.py")
    
    def test_01_create_admin_user(self):
        """Test: Create admin user for testing"""
        response = requests.post(
            f"{BASE_URL}/api/auth/register",
            json={
                "email": "inventory_admin@test.com",
                "password": "Admin1234",
                "name": "Inventory Admin",
                "role": "admin"
            }
        )
        
        print(f"\n👤 Admin Registration: {response.status_code}")
        if response.status_code == 201:
            print("✅ Admin user created")
        elif response.status_code == 400:
            print("ℹ️  Admin user already exists")
        
        assert response.status_code in [201, 400]
    
    def test_02_login_admin(self):
        """Test: Login as admin"""
        response = requests.post(
            f"{BASE_URL}/api/auth/login",
            json={
                "email": "inventory_admin@test.com",
                "password": "Admin1234"
            }
        )
        
        print(f"\n🔐 Admin Login: {response.status_code}")
        assert response.status_code == 200
        
        data = response.json()
        self.admin_token = data['data']['access_token']
        print(f"✅ Admin token: {self.admin_token[:20]}...")
    
    def test_03_create_category(self):
        """Test: Create toy category"""
        # Login first
        login_response = requests.post(
            f"{BASE_URL}/api/auth/login",
            json={"email": "inventory_admin@test.com", "password": "Admin1234"}
        )
        token = login_response.json()['data']['access_token']
        
        # Create category
        response = requests.post(
            f"{BASE_URL}/api/inventory/categories",
            headers={"Authorization": f"Bearer {token}"},
            json={
                "name": "Electronic Toys",
                "description": "Battery-powered electronic toys"
            }
        )
        
        print(f"\n📁 Create Category: {response.status_code}")
        print(f"Response: {response.json()}")
        
        if response.status_code == 201:
            print("✅ Category created successfully!")
        elif response.status_code == 400:
            print("ℹ️  Category already exists")
        
        assert response.status_code in [201, 400]
    
    def test_04_create_another_category(self):
        """Test: Create second category"""
        login_response = requests.post(
            f"{BASE_URL}/api/auth/login",
            json={"email": "inventory_admin@test.com", "password": "Admin1234"}
        )
        token = login_response.json()['data']['access_token']
        
        response = requests.post(
            f"{BASE_URL}/api/inventory/categories",
            headers={"Authorization": f"Bearer {token}"},
            json={
                "name": "Plush Toys",
                "description": "Soft stuffed toys"
            }
        )
        
        print(f"\n📁 Create Second Category: {response.status_code}")
        assert response.status_code in [201, 400]
    
    def test_05_get_all_categories(self):
        """Test: Get all categories"""
        login_response = requests.post(
            f"{BASE_URL}/api/auth/login",
            json={"email": "inventory_admin@test.com", "password": "Admin1234"}
        )
        token = login_response.json()['data']['access_token']
        
        response = requests.get(
            f"{BASE_URL}/api/inventory/categories",
            headers={"Authorization": f"Bearer {token}"}
        )
        
        print(f"\n📋 Get Categories: {response.status_code}")
        print(f"Categories: {response.json()}")
        
        assert response.status_code == 200
        data = response.json()
        assert len(data['data']) >= 2
        print(f"✅ Found {len(data['data'])} categories")
    
    def test_06_add_toy(self):
        """Test: Add toy to inventory (FR1.1)"""
        login_response = requests.post(
            f"{BASE_URL}/api/auth/login",
            json={"email": "inventory_admin@test.com", "password": "Admin1234"}
        )
        token = login_response.json()['data']['access_token']
        
        response = requests.post(
            f"{BASE_URL}/api/inventory",
            headers={"Authorization": f"Bearer {token}"},
            json={
                "name": "Robot Car RC-2000",
                "category_id": 1,
                "price": 49.99,
                "stock": 25,
                "attributes": {
                    "voltage": "9V",
                    "battery_life": "6 months",
                    "remote_control": True
                }
            }
        )
        
        print(f"\n🤖 Add Toy: {response.status_code}")
        print(f"Response: {response.json()}")
        
        assert response.status_code == 201
        data = response.json()
        assert data['success'] == True
        assert data['data']['name'] == "Robot Car RC-2000"
        assert data['data']['price'] == 49.99
        print("✅ Toy added to MySQL database!")
    
    def test_07_add_low_stock_toy(self):
        """Test: Add toy with low stock warning (FR1.3)"""
        login_response = requests.post(
            f"{BASE_URL}/api/auth/login",
            json={"email": "inventory_admin@test.com", "password": "Admin1234"}
        )
        token = login_response.json()['data']['access_token']
        
        response = requests.post(
            f"{BASE_URL}/api/inventory",
            headers={"Authorization": f"Bearer {token}"},
            json={
                "name": "Limited Edition Teddy",
                "category_id": 2,
                "price": 29.99,
                "stock": 5
            }
        )
        
        print(f"\n⚠️  Add Low Stock Toy: {response.status_code}")
        print(f"Response: {response.json()}")
        
        assert response.status_code == 201
        data = response.json()
        assert "Low stock" in data['message']
        print("✅ Low stock warning triggered!")
    
    def test_08_get_all_toys(self):
        """Test: Get all toys with pagination (FR2.1)"""
        login_response = requests.post(
            f"{BASE_URL}/api/auth/login",
            json={"email": "inventory_admin@test.com", "password": "Admin1234"}
        )
        token = login_response.json()['data']['access_token']
        
        response = requests.get(
            f"{BASE_URL}/api/inventory?page=1&per_page=10",
            headers={"Authorization": f"Bearer {token}"}
        )
        
        print(f"\n📦 Get All Toys: {response.status_code}")
        print(f"Response: {response.json()}")
        
        assert response.status_code == 200
        data = response.json()
        assert 'toys' in data['data']
        assert 'pagination' in data['data']
        print(f"✅ Found {len(data['data']['toys'])} toys")
    
    def test_09_filter_toys_by_category(self):
        """Test: Filter toys by category (FR2.1)"""
        login_response = requests.post(
            f"{BASE_URL}/api/auth/login",
            json={"email": "inventory_admin@test.com", "password": "Admin1234"}
        )
        token = login_response.json()['data']['access_token']
        
        response = requests.get(
            f"{BASE_URL}/api/inventory?category_id=1",
            headers={"Authorization": f"Bearer {token}"}
        )
        
        print(f"\n🔍 Filter by Category: {response.status_code}")
        print(f"Response: {response.json()}")
        
        assert response.status_code == 200
        data = response.json()
        for toy in data['data']['toys']:
            assert toy['category_id'] == 1
        print("✅ Category filter working!")
    
    def test_10_search_toys(self):
        """Test: Search toys by name (FR2.1)"""
        login_response = requests.post(
            f"{BASE_URL}/api/auth/login",
            json={"email": "inventory_admin@test.com", "password": "Admin1234"}
        )
        token = login_response.json()['data']['access_token']
        
        response = requests.get(
            f"{BASE_URL}/api/inventory?search=Robot",
            headers={"Authorization": f"Bearer {token}"}
        )
        
        print(f"\n🔎 Search Toys: {response.status_code}")
        print(f"Response: {response.json()}")
        
        assert response.status_code == 200
        data = response.json()
        if len(data['data']['toys']) > 0:
            assert 'Robot' in data['data']['toys'][0]['name']
        print("✅ Search working!")
    
    def test_11_get_toy_by_id(self):
        """Test: Get toy details by ID (FR2.2)"""
        login_response = requests.post(
            f"{BASE_URL}/api/auth/login",
            json={"email": "inventory_admin@test.com", "password": "Admin1234"}
        )
        token = login_response.json()['data']['access_token']
        
        response = requests.get(
            f"{BASE_URL}/api/inventory/1",
            headers={"Authorization": f"Bearer {token}"}
        )
        
        print(f"\n🎯 Get Toy by ID: {response.status_code}")
        print(f"Response: {response.json()}")
        
        assert response.status_code == 200
        data = response.json()
        assert 'toy_id' in data['data']
        assert 'attributes' in data['data']
        print("✅ Toy details retrieved with dynamic attributes!")
    
    def test_12_update_toy(self):
        """Test: Update toy details (FR1.3)"""
        login_response = requests.post(
            f"{BASE_URL}/api/auth/login",
            json={"email": "inventory_admin@test.com", "password": "Admin1234"}
        )
        token = login_response.json()['data']['access_token']
        
        response = requests.put(
            f"{BASE_URL}/api/inventory/1",
            headers={"Authorization": f"Bearer {token}"},
            json={
                "price": 44.99,
                "stock": 30
            }
        )
        
        print(f"\n✏️  Update Toy: {response.status_code}")
        print(f"Response: {response.json()}")
        
        assert response.status_code == 200
        data = response.json()
        assert data['data']['price'] == 44.99
        assert data['data']['stock'] == 30
        print("✅ Toy updated in MySQL!")
    
    def test_13_invalid_price(self):
        """Test: Cannot add toy with invalid price (FR1.2)"""
        login_response = requests.post(
            f"{BASE_URL}/api/auth/login",
            json={"email": "inventory_admin@test.com", "password": "Admin1234"}
        )
        token = login_response.json()['data']['access_token']
        
        response = requests.post(
            f"{BASE_URL}/api/inventory",
            headers={"Authorization": f"Bearer {token}"},
            json={
                "name": "Invalid Toy",
                "category_id": 1,
                "price": -10,
                "stock": 20
            }
        )
        
        print(f"\n❌ Invalid Price Test: {response.status_code}")
        print(f"Response: {response.json()}")
        
        assert response.status_code == 400
        data = response.json()
        assert data['success'] == False
        print("✅ Price validation working!")
    
    def test_14_invalid_stock(self):
        """Test: Cannot add toy with negative stock (FR1.2)"""
        login_response = requests.post(
            f"{BASE_URL}/api/auth/login",
            json={"email": "inventory_admin@test.com", "password": "Admin1234"}
        )
        token = login_response.json()['data']['access_token']
        
        response = requests.post(
            f"{BASE_URL}/api/inventory",
            headers={"Authorization": f"Bearer {token}"},
            json={
                "name": "Invalid Toy",
                "category_id": 1,
                "price": 20,
                "stock": -5
            }
        )
        
        print(f"\n❌ Invalid Stock Test: {response.status_code}")
        assert response.status_code == 400
        print("✅ Stock validation working!")

if __name__ == '__main__':
    print("=" * 60)
    print("🧪 PHASE 2 INTEGRATION TESTS - Inventory Management")
    print("=" * 60)
    print("\n⚠️  IMPORTANT: Make sure Flask app is running!")
    print("   Run in another terminal: python run.py")
    print("\n" + "=" * 60)
    
    pytest.main([__file__, '-v', '-s'])
