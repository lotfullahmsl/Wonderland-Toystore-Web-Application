"""
Phase 1 Integration Tests - Tests against actual MySQL database
These tests will insert real data into your wonderland_toystore database
"""
import pytest
import json
import requests
import time

# Base URL for the running Flask app
BASE_URL = "http://localhost:5000"

class TestPhase1Integration:
    """Integration tests that use the actual MySQL database"""
    
    @classmethod
    def setup_class(cls):
        """Setup before all tests - ensure Flask app is running"""
        try:
            response = requests.get(f"{BASE_URL}/api/auth/me")
            print("✅ Flask app is running")
        except requests.exceptions.ConnectionError:
            pytest.skip("Flask app is not running. Start it with: python run.py")
    
    def test_01_register_user(self):
        """Test: Register a new user in MySQL database"""
        response = requests.post(
            f"{BASE_URL}/api/auth/register",
            json={
                "email": "integration_test@example.com",
                "password": "Test1234",
                "name": "Integration Test User",
                "address": "123 Test Street"
            }
        )
        
        print(f"\n📝 Registration Response: {response.status_code}")
        print(f"Response Data: {response.json()}")
        
        assert response.status_code == 201
        data = response.json()
        assert data['success'] == True
        assert data['data']['email'] == "integration_test@example.com"
        assert data['data']['name'] == "Integration Test User"
        
        print("✅ User registered successfully in MySQL!")
    
    def test_02_login_user(self):
        """Test: Login with the registered user"""
        response = requests.post(
            f"{BASE_URL}/api/auth/login",
            json={
                "email": "integration_test@example.com",
                "password": "Test1234"
            }
        )
        
        print(f"\n🔐 Login Response: {response.status_code}")
        print(f"Response Data: {response.json()}")
        
        assert response.status_code == 200
        data = response.json()
        assert data['success'] == True
        assert 'access_token' in data['data']
        
        # Save token for next tests
        self.token = data['data']['access_token']
        print(f"✅ Login successful! Token: {self.token[:20]}...")
    
    def test_03_get_current_user(self):
        """Test: Get current user profile with JWT token"""
        # First login to get token
        login_response = requests.post(
            f"{BASE_URL}/api/auth/login",
            json={
                "email": "integration_test@example.com",
                "password": "Test1234"
            }
        )
        token = login_response.json()['data']['access_token']
        
        # Get profile
        response = requests.get(
            f"{BASE_URL}/api/auth/me",
            headers={"Authorization": f"Bearer {token}"}
        )
        
        print(f"\n👤 Get Profile Response: {response.status_code}")
        print(f"Response Data: {response.json()}")
        
        assert response.status_code == 200
        data = response.json()
        assert data['success'] == True
        assert data['data']['email'] == "integration_test@example.com"
        
        print("✅ Profile retrieved successfully!")
    
    def test_04_update_profile(self):
        """Test: Update user profile"""
        # Login first
        login_response = requests.post(
            f"{BASE_URL}/api/auth/login",
            json={
                "email": "integration_test@example.com",
                "password": "Test1234"
            }
        )
        token = login_response.json()['data']['access_token']
        
        # Update profile
        response = requests.put(
            f"{BASE_URL}/api/auth/profile",
            headers={"Authorization": f"Bearer {token}"},
            json={
                "name": "Updated Test User",
                "address": "456 New Street"
            }
        )
        
        print(f"\n✏️ Update Profile Response: {response.status_code}")
        print(f"Response Data: {response.json()}")
        
        assert response.status_code == 200
        data = response.json()
        assert data['success'] == True
        assert data['data']['name'] == "Updated Test User"
        assert data['data']['address'] == "456 New Street"
        
        print("✅ Profile updated successfully in MySQL!")
    
    def test_05_change_password(self):
        """Test: Change user password"""
        # Login first
        login_response = requests.post(
            f"{BASE_URL}/api/auth/login",
            json={
                "email": "integration_test@example.com",
                "password": "Test1234"
            }
        )
        token = login_response.json()['data']['access_token']
        
        # Change password
        response = requests.post(
            f"{BASE_URL}/api/auth/change-password",
            headers={"Authorization": f"Bearer {token}"},
            json={
                "current_password": "Test1234",
                "new_password": "NewPass123"
            }
        )
        
        print(f"\n🔑 Change Password Response: {response.status_code}")
        print(f"Response Data: {response.json()}")
        
        assert response.status_code == 200
        data = response.json()
        assert data['success'] == True
        
        # Verify can login with new password
        login_response = requests.post(
            f"{BASE_URL}/api/auth/login",
            json={
                "email": "integration_test@example.com",
                "password": "NewPass123"
            }
        )
        assert login_response.status_code == 200
        
        print("✅ Password changed successfully!")
    
    def test_06_duplicate_email(self):
        """Test: Cannot register with duplicate email"""
        response = requests.post(
            f"{BASE_URL}/api/auth/register",
            json={
                "email": "integration_test@example.com",
                "password": "Test5678"
            }
        )
        
        print(f"\n🚫 Duplicate Email Response: {response.status_code}")
        print(f"Response Data: {response.json()}")
        
        assert response.status_code == 400
        data = response.json()
        assert data['success'] == False
        assert 'already registered' in data['message'].lower()
        
        print("✅ Duplicate email prevention working!")
    
    def test_07_invalid_login(self):
        """Test: Cannot login with wrong password"""
        response = requests.post(
            f"{BASE_URL}/api/auth/login",
            json={
                "email": "integration_test@example.com",
                "password": "WrongPassword123"
            }
        )
        
        print(f"\n❌ Invalid Login Response: {response.status_code}")
        print(f"Response Data: {response.json()}")
        
        assert response.status_code == 401
        data = response.json()
        assert data['success'] == False
        
        print("✅ Invalid login prevention working!")

if __name__ == '__main__':
    print("=" * 60)
    print("🧪 PHASE 1 INTEGRATION TESTS - MySQL Database")
    print("=" * 60)
    print("\n⚠️  IMPORTANT: Make sure Flask app is running!")
    print("   Run in another terminal: python run.py")
    print("\n" + "=" * 60)
    
    pytest.main([__file__, '-v', '-s'])
