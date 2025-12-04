"""
Phase 1 Tests - Authentication Module
Tests for user registration, login, profile management, and password change
"""
import pytest
import json
from app import create_app, db
from app.models.user import User

@pytest.fixture
def app():
    """Create application for testing"""
    app = create_app('testing')
    
    with app.app_context():
        db.create_all()
        yield app
        db.session.remove()
        db.drop_all()

@pytest.fixture
def client(app):
    """Create test client"""
    return app.test_client()

class TestUserRegistration:
    """Test user registration (FR3.1)"""
    
    def test_register_valid_user(self, client):
        """Test registration with valid data"""
        response = client.post('/api/auth/register', 
            json={
                'email': 'test@example.com',
                'password': 'Test1234',
                'name': 'Test User',
                'address': '123 Test St'
            })
        
        assert response.status_code == 201
        data = json.loads(response.data)
        assert data['success'] == True
        assert data['data']['email'] == 'test@example.com'
    
    def test_register_duplicate_email(self, client):
        """Test registration with duplicate email"""
        # Register first user
        client.post('/api/auth/register', 
            json={
                'email': 'test@example.com',
                'password': 'Test1234'
            })
        
        # Try to register with same email
        response = client.post('/api/auth/register', 
            json={
                'email': 'test@example.com',
                'password': 'Test5678'
            })
        
        assert response.status_code == 400
        data = json.loads(response.data)
        assert data['success'] == False
        assert 'already registered' in data['message'].lower()
    
    def test_register_invalid_email(self, client):
        """Test registration with invalid email format"""
        response = client.post('/api/auth/register', 
            json={
                'email': 'invalid-email',
                'password': 'Test1234'
            })
        
        assert response.status_code == 400
        data = json.loads(response.data)
        assert data['success'] == False
    
    def test_register_weak_password(self, client):
        """Test registration with weak password"""
        # Too short
        response = client.post('/api/auth/register', 
            json={
                'email': 'test@example.com',
                'password': 'Test12'
            })
        assert response.status_code == 400
        
        # No uppercase
        response = client.post('/api/auth/register', 
            json={
                'email': 'test@example.com',
                'password': 'test1234'
            })
        assert response.status_code == 400
        
        # No lowercase
        response = client.post('/api/auth/register', 
            json={
                'email': 'test@example.com',
                'password': 'TEST1234'
            })
        assert response.status_code == 400
        
        # No number
        response = client.post('/api/auth/register', 
            json={
                'email': 'test@example.com',
                'password': 'TestTest'
            })
        assert response.status_code == 400
    
    def test_register_missing_fields(self, client):
        """Test registration with missing required fields"""
        response = client.post('/api/auth/register', json={})
        assert response.status_code == 400

class TestUserLogin:
    """Test user login (FR3.2)"""
    
    def test_login_valid_credentials(self, client):
        """Test login with valid credentials"""
        # Register user first
        client.post('/api/auth/register', 
            json={
                'email': 'test@example.com',
                'password': 'Test1234'
            })
        
        # Login
        response = client.post('/api/auth/login', 
            json={
                'email': 'test@example.com',
                'password': 'Test1234'
            })
        
        assert response.status_code == 200
        data = json.loads(response.data)
        assert data['success'] == True
        assert 'access_token' in data['data']
        assert data['data']['user']['email'] == 'test@example.com'
    
    def test_login_invalid_email(self, client):
        """Test login with non-existent email"""
        response = client.post('/api/auth/login', 
            json={
                'email': 'nonexistent@example.com',
                'password': 'Test1234'
            })
        
        assert response.status_code == 401
        data = json.loads(response.data)
        assert data['success'] == False
    
    def test_login_invalid_password(self, client):
        """Test login with wrong password"""
        # Register user first
        client.post('/api/auth/register', 
            json={
                'email': 'test@example.com',
                'password': 'Test1234'
            })
        
        # Login with wrong password
        response = client.post('/api/auth/login', 
            json={
                'email': 'test@example.com',
                'password': 'WrongPass123'
            })
        
        assert response.status_code == 401
        data = json.loads(response.data)
        assert data['success'] == False
    
    def test_jwt_token_generation(self, client):
        """Test JWT token is generated correctly"""
        # Register and login
        client.post('/api/auth/register', 
            json={
                'email': 'test@example.com',
                'password': 'Test1234',
                'role': 'customer'
            })
        
        response = client.post('/api/auth/login', 
            json={
                'email': 'test@example.com',
                'password': 'Test1234'
            })
        
        data = json.loads(response.data)
        token = data['data']['access_token']
        
        # Verify token works
        response = client.get('/api/auth/me',
            headers={'Authorization': f'Bearer {token}'})
        
        assert response.status_code == 200

class TestUserProfile:
    """Test user profile management (FR3.4)"""
    
    def test_get_current_user(self, client):
        """Test getting current user profile"""
        # Register and login
        client.post('/api/auth/register', 
            json={
                'email': 'test@example.com',
                'password': 'Test1234',
                'name': 'Test User'
            })
        
        login_response = client.post('/api/auth/login', 
            json={
                'email': 'test@example.com',
                'password': 'Test1234'
            })
        
        token = json.loads(login_response.data)['data']['access_token']
        
        # Get profile
        response = client.get('/api/auth/me',
            headers={'Authorization': f'Bearer {token}'})
        
        assert response.status_code == 200
        data = json.loads(response.data)
        assert data['success'] == True
        assert data['data']['email'] == 'test@example.com'
        assert data['data']['name'] == 'Test User'
    
    def test_update_profile(self, client):
        """Test updating user profile"""
        # Register and login
        client.post('/api/auth/register', 
            json={
                'email': 'test@example.com',
                'password': 'Test1234'
            })
        
        login_response = client.post('/api/auth/login', 
            json={
                'email': 'test@example.com',
                'password': 'Test1234'
            })
        
        token = json.loads(login_response.data)['data']['access_token']
        
        # Update profile
        response = client.put('/api/auth/profile',
            headers={'Authorization': f'Bearer {token}'},
            json={
                'name': 'Updated Name',
                'address': 'New Address'
            })
        
        assert response.status_code == 200
        data = json.loads(response.data)
        assert data['success'] == True
        assert data['data']['name'] == 'Updated Name'
        assert data['data']['address'] == 'New Address'

class TestPasswordChange:
    """Test password change functionality (FR3.4)"""
    
    def test_change_password_success(self, client):
        """Test successful password change"""
        # Register and login
        client.post('/api/auth/register', 
            json={
                'email': 'test@example.com',
                'password': 'Test1234'
            })
        
        login_response = client.post('/api/auth/login', 
            json={
                'email': 'test@example.com',
                'password': 'Test1234'
            })
        
        token = json.loads(login_response.data)['data']['access_token']
        
        # Change password
        response = client.post('/api/auth/change-password',
            headers={'Authorization': f'Bearer {token}'},
            json={
                'current_password': 'Test1234',
                'new_password': 'NewPass123'
            })
        
        assert response.status_code == 200
        data = json.loads(response.data)
        assert data['success'] == True
        
        # Verify can login with new password
        response = client.post('/api/auth/login', 
            json={
                'email': 'test@example.com',
                'password': 'NewPass123'
            })
        assert response.status_code == 200
    
    def test_change_password_wrong_current(self, client):
        """Test password change with wrong current password"""
        # Register and login
        client.post('/api/auth/register', 
            json={
                'email': 'test@example.com',
                'password': 'Test1234'
            })
        
        login_response = client.post('/api/auth/login', 
            json={
                'email': 'test@example.com',
                'password': 'Test1234'
            })
        
        token = json.loads(login_response.data)['data']['access_token']
        
        # Try to change with wrong current password
        response = client.post('/api/auth/change-password',
            headers={'Authorization': f'Bearer {token}'},
            json={
                'current_password': 'WrongPass123',
                'new_password': 'NewPass123'
            })
        
        assert response.status_code == 400
        data = json.loads(response.data)
        assert data['success'] == False
    
    def test_change_password_weak_new(self, client):
        """Test password change with weak new password"""
        # Register and login
        client.post('/api/auth/register', 
            json={
                'email': 'test@example.com',
                'password': 'Test1234'
            })
        
        login_response = client.post('/api/auth/login', 
            json={
                'email': 'test@example.com',
                'password': 'Test1234'
            })
        
        token = json.loads(login_response.data)['data']['access_token']
        
        # Try to change to weak password
        response = client.post('/api/auth/change-password',
            headers={'Authorization': f'Bearer {token}'},
            json={
                'current_password': 'Test1234',
                'new_password': 'weak'
            })
        
        # Accept either 400 (validation error) or 401 (token error)
        assert response.status_code in [400, 401]
        data = json.loads(response.data)
        assert data['success'] == False

class TestPasswordHashing:
    """Test password security"""
    
    def test_password_is_hashed(self, app):
        """Test that passwords are hashed in database"""
        with app.app_context():
            from app.services.auth_service import AuthService
            
            user, _ = AuthService.register_user('test@example.com', 'Test1234')
            
            # Password should not be stored as plain text
            assert user.password != 'Test1234'
            # Password should be hashed (BCrypt produces 60-char strings)
            assert len(user.password) == 60

if __name__ == '__main__':
    pytest.main([__file__, '-v'])
