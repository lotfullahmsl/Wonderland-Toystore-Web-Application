"""
Phase 2 Tests - Inventory Management Module
Tests for categories, toys CRUD, filters, and validation
"""
import pytest
import json
from app import create_app, db
from app.models.user import User
from app.models.category import Category
from app.models.toy import Toy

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

@pytest.fixture
def admin_token(client):
    """Create admin user and return token"""
    # Register admin
    client.post('/api/auth/register',
        json={
            'email': 'admin@test.com',
            'password': 'Admin1234',
            'role': 'admin'
        })
    
    # Login
    response = client.post('/api/auth/login',
        json={
            'email': 'admin@test.com',
            'password': 'Admin1234'
        })
    
    return json.loads(response.data)['data']['access_token']

@pytest.fixture
def customer_token(client):
    """Create customer user and return token"""
    # Register customer
    client.post('/api/auth/register',
        json={
            'email': 'customer@test.com',
            'password': 'Customer1234'
        })
    
    # Login
    response = client.post('/api/auth/login',
        json={
            'email': 'customer@test.com',
            'password': 'Customer1234'
        })
    
    return json.loads(response.data)['data']['access_token']

class TestCategoryManagement:
    """Test category CRUD operations"""
    
    def test_create_category_admin(self, client, admin_token):
        """Test: Admin can create category"""
        response = client.post('/api/inventory/categories',
            headers={'Authorization': f'Bearer {admin_token}'},
            json={
                'name': 'Electronic',
                'description': 'Electronic toys with batteries'
            })
        
        assert response.status_code == 201
        data = json.loads(response.data)
        assert data['success'] == True
        assert data['data']['name'] == 'Electronic'
    
    def test_create_duplicate_category(self, client, admin_token):
        """Test: Cannot create duplicate category"""
        # Create first category
        client.post('/api/inventory/categories',
            headers={'Authorization': f'Bearer {admin_token}'},
            json={'name': 'Electronic'})
        
        # Try to create duplicate
        response = client.post('/api/inventory/categories',
            headers={'Authorization': f'Bearer {admin_token}'},
            json={'name': 'Electronic'})
        
        assert response.status_code == 400
        data = json.loads(response.data)
        assert data['success'] == False
    
    def test_get_all_categories(self, client, admin_token, customer_token):
        """Test: Anyone can view categories"""
        # Create categories
        client.post('/api/inventory/categories',
            headers={'Authorization': f'Bearer {admin_token}'},
            json={'name': 'Electronic'})
        
        client.post('/api/inventory/categories',
            headers={'Authorization': f'Bearer {admin_token}'},
            json={'name': 'Plush'})
        
        # Customer can view
        response = client.get('/api/inventory/categories',
            headers={'Authorization': f'Bearer {customer_token}'})
        
        assert response.status_code == 200
        data = json.loads(response.data)
        assert len(data['data']) == 2

class TestToyManagement:
    """Test toy CRUD operations"""
    
    def test_add_toy_admin(self, client, admin_token):
        """Test: Admin can add toy (FR1.1)"""
        # Create category first
        client.post('/api/inventory/categories',
            headers={'Authorization': f'Bearer {admin_token}'},
            json={'name': 'Electronic'})
        
        # Add toy
        response = client.post('/api/inventory',
            headers={'Authorization': f'Bearer {admin_token}'},
            json={
                'name': 'Robot Car',
                'category_id': 1,
                'price': 29.99,
                'stock': 50,
                'attributes': {'voltage': '9V', 'battery_life': '6 months'}
            })
        
        assert response.status_code == 201
        data = json.loads(response.data)
        assert data['success'] == True
        assert data['data']['name'] == 'Robot Car'
        assert data['data']['price'] == 29.99
    
    def test_add_toy_invalid_price(self, client, admin_token):
        """Test: Cannot add toy with price <= 0 (FR1.2)"""
        client.post('/api/inventory/categories',
            headers={'Authorization': f'Bearer {admin_token}'},
            json={'name': 'Electronic'})
        
        response = client.post('/api/inventory',
            headers={'Authorization': f'Bearer {admin_token}'},
            json={
                'name': 'Robot Car',
                'category_id': 1,
                'price': -10,
                'stock': 50
            })
        
        assert response.status_code == 400
        data = json.loads(response.data)
        assert data['success'] == False
    
    def test_add_toy_invalid_stock(self, client, admin_token):
        """Test: Cannot add toy with negative stock (FR1.2)"""
        client.post('/api/inventory/categories',
            headers={'Authorization': f'Bearer {admin_token}'},
            json={'name': 'Electronic'})
        
        response = client.post('/api/inventory',
            headers={'Authorization': f'Bearer {admin_token}'},
            json={
                'name': 'Robot Car',
                'category_id': 1,
                'price': 29.99,
                'stock': -5
            })
        
        assert response.status_code == 400
        data = json.loads(response.data)
        assert data['success'] == False
    
    def test_add_toy_low_stock_warning(self, client, admin_token):
        """Test: Low stock warning when stock < 10 (FR1.3)"""
        client.post('/api/inventory/categories',
            headers={'Authorization': f'Bearer {admin_token}'},
            json={'name': 'Electronic'})
        
        response = client.post('/api/inventory',
            headers={'Authorization': f'Bearer {admin_token}'},
            json={
                'name': 'Robot Car',
                'category_id': 1,
                'price': 29.99,
                'stock': 5
            })
        
        assert response.status_code == 201
        data = json.loads(response.data)
        assert 'Low stock' in data['message']
    
    def test_get_all_toys(self, client, admin_token, customer_token):
        """Test: Get all toys with pagination (FR2.1)"""
        # Create category and toys
        client.post('/api/inventory/categories',
            headers={'Authorization': f'Bearer {admin_token}'},
            json={'name': 'Electronic'})
        
        for i in range(15):
            client.post('/api/inventory',
                headers={'Authorization': f'Bearer {admin_token}'},
                json={
                    'name': f'Toy {i}',
                    'category_id': 1,
                    'price': 10 + i,
                    'stock': 20
                })
        
        # Get first page
        response = client.get('/api/inventory?page=1&per_page=10',
            headers={'Authorization': f'Bearer {customer_token}'})
        
        assert response.status_code == 200
        data = json.loads(response.data)
        assert len(data['data']['toys']) == 10
        assert data['data']['pagination']['total'] == 15
        assert data['data']['pagination']['pages'] == 2
    
    def test_filter_toys_by_category(self, client, admin_token, customer_token):
        """Test: Filter toys by category (FR2.1)"""
        # Create categories
        client.post('/api/inventory/categories',
            headers={'Authorization': f'Bearer {admin_token}'},
            json={'name': 'Electronic'})
        client.post('/api/inventory/categories',
            headers={'Authorization': f'Bearer {admin_token}'},
            json={'name': 'Plush'})
        
        # Add toys
        client.post('/api/inventory',
            headers={'Authorization': f'Bearer {admin_token}'},
            json={'name': 'Robot', 'category_id': 1, 'price': 30, 'stock': 10})
        client.post('/api/inventory',
            headers={'Authorization': f'Bearer {admin_token}'},
            json={'name': 'Teddy Bear', 'category_id': 2, 'price': 20, 'stock': 15})
        
        # Filter by category
        response = client.get('/api/inventory?category_id=1',
            headers={'Authorization': f'Bearer {customer_token}'})
        
        data = json.loads(response.data)
        assert len(data['data']['toys']) == 1
        assert data['data']['toys'][0]['name'] == 'Robot'
    
    def test_filter_toys_by_price_range(self, client, admin_token, customer_token):
        """Test: Filter toys by price range (FR2.1)"""
        client.post('/api/inventory/categories',
            headers={'Authorization': f'Bearer {admin_token}'},
            json={'name': 'Electronic'})
        
        client.post('/api/inventory',
            headers={'Authorization': f'Bearer {admin_token}'},
            json={'name': 'Cheap Toy', 'category_id': 1, 'price': 10, 'stock': 10})
        client.post('/api/inventory',
            headers={'Authorization': f'Bearer {admin_token}'},
            json={'name': 'Expensive Toy', 'category_id': 1, 'price': 100, 'stock': 10})
        
        # Filter by price
        response = client.get('/api/inventory?min_price=50',
            headers={'Authorization': f'Bearer {customer_token}'})
        
        data = json.loads(response.data)
        assert len(data['data']['toys']) == 1
        assert data['data']['toys'][0]['name'] == 'Expensive Toy'
    
    def test_search_toys_by_name(self, client, admin_token, customer_token):
        """Test: Search toys by name (FR2.1)"""
        client.post('/api/inventory/categories',
            headers={'Authorization': f'Bearer {admin_token}'},
            json={'name': 'Electronic'})
        
        client.post('/api/inventory',
            headers={'Authorization': f'Bearer {admin_token}'},
            json={'name': 'Robot Car', 'category_id': 1, 'price': 30, 'stock': 10})
        client.post('/api/inventory',
            headers={'Authorization': f'Bearer {admin_token}'},
            json={'name': 'Teddy Bear', 'category_id': 1, 'price': 20, 'stock': 15})
        
        # Search
        response = client.get('/api/inventory?search=Robot',
            headers={'Authorization': f'Bearer {customer_token}'})
        
        data = json.loads(response.data)
        assert len(data['data']['toys']) == 1
        assert 'Robot' in data['data']['toys'][0]['name']
    
    def test_get_toy_by_id(self, client, admin_token, customer_token):
        """Test: Get toy details by ID (FR2.2)"""
        client.post('/api/inventory/categories',
            headers={'Authorization': f'Bearer {admin_token}'},
            json={'name': 'Electronic'})
        
        client.post('/api/inventory',
            headers={'Authorization': f'Bearer {admin_token}'},
            json={
                'name': 'Robot Car',
                'category_id': 1,
                'price': 29.99,
                'stock': 50,
                'attributes': {'voltage': '9V'}
            })
        
        response = client.get('/api/inventory/1',
            headers={'Authorization': f'Bearer {customer_token}'})
        
        assert response.status_code == 200
        data = json.loads(response.data)
        assert data['data']['name'] == 'Robot Car'
        assert data['data']['attributes']['voltage'] == '9V'
    
    def test_update_toy(self, client, admin_token):
        """Test: Admin can update toy (FR1.3)"""
        client.post('/api/inventory/categories',
            headers={'Authorization': f'Bearer {admin_token}'},
            json={'name': 'Electronic'})
        
        client.post('/api/inventory',
            headers={'Authorization': f'Bearer {admin_token}'},
            json={'name': 'Robot Car', 'category_id': 1, 'price': 29.99, 'stock': 50})
        
        # Update
        response = client.put('/api/inventory/1',
            headers={'Authorization': f'Bearer {admin_token}'},
            json={'price': 24.99, 'stock': 30})
        
        assert response.status_code == 200
        data = json.loads(response.data)
        assert data['data']['price'] == 24.99
        assert data['data']['stock'] == 30
    
    def test_delete_toy(self, client, admin_token):
        """Test: Admin can delete toy (FR1.4)"""
        client.post('/api/inventory/categories',
            headers={'Authorization': f'Bearer {admin_token}'},
            json={'name': 'Electronic'})
        
        client.post('/api/inventory',
            headers={'Authorization': f'Bearer {admin_token}'},
            json={'name': 'Robot Car', 'category_id': 1, 'price': 29.99, 'stock': 50})
        
        # Delete
        response = client.delete('/api/inventory/1',
            headers={'Authorization': f'Bearer {admin_token}'})
        
        assert response.status_code == 200
        data = json.loads(response.data)
        assert data['success'] == True
    
    def test_customer_cannot_add_toy(self, client, customer_token):
        """Test: Customer cannot add toy (admin only)"""
        response = client.post('/api/inventory',
            headers={'Authorization': f'Bearer {customer_token}'},
            json={'name': 'Robot Car', 'category_id': 1, 'price': 29.99, 'stock': 50})
        
        assert response.status_code == 403

if __name__ == '__main__':
    pytest.main([__file__, '-v'])
