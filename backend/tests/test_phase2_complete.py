"""
Phase 2 Complete Integration Tests
Tests inventory, cart, and order functionality end-to-end
"""
import sys
import os
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

import pytest
from app import create_app, db
from app.models.user import User
from app.models.category import Category
from app.models.toy import Toy
from app.models.cart import Cart
from app.models.order import Order, OrderItem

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
    """Create admin user and get token"""
    # Register admin
    client.post('/api/auth/register', json={
        'email': 'admin@test.com',
        'password': 'Admin123',
        'name': 'Admin User',
        'address': '123 Admin St',
        'role': 'admin'
    })
    
    # Login
    response = client.post('/api/auth/login', json={
        'email': 'admin@test.com',
        'password': 'Admin123'
    })
    
    data = response.get_json()
    return data['data']['access_token']

@pytest.fixture
def customer_token(client):
    """Create customer user and get token"""
    # Register customer
    client.post('/api/auth/register', json={
        'email': 'customer@test.com',
        'password': 'Customer123',
        'name': 'Customer User',
        'address': '456 Customer Ave'
    })
    
    # Login
    response = client.post('/api/auth/login', json={
        'email': 'customer@test.com',
        'password': 'Customer123'
    })
    
    data = response.get_json()
    return data['data']['access_token']

@pytest.fixture
def sample_category(app):
    """Create sample category"""
    with app.app_context():
        category = Category(name='Electronic', description='Electronic toys')
        db.session.add(category)
        db.session.commit()
        return category.category_id

@pytest.fixture
def sample_toy(app, sample_category):
    """Create sample toy"""
    with app.app_context():
        toy = Toy(
            category_id=sample_category,
            name='Robot Toy',
            price=29.99,
            stock=50,
            attributes={'battery': 'AA', 'age_range': '5+'}
        )
        db.session.add(toy)
        db.session.commit()
        return toy.toy_id


class TestInventoryManagement:
    """Test inventory CRUD operations"""
    
    def test_add_toy(self, client, admin_token, sample_category):
        """Test adding new toy"""
        response = client.post('/api/inventory', 
            headers={'Authorization': f'Bearer {admin_token}'},
            json={
                'category_id': sample_category,
                'name': 'Test Toy',
                'price': 19.99,
                'stock': 100,
                'attributes': {'color': 'red'}
            }
        )
        
        assert response.status_code == 201
        assert response.json['success'] is True
        assert response.json['data']['name'] == 'Test Toy'
        assert response.json['data']['price'] == 19.99
    
    def test_get_all_toys(self, client, customer_token, sample_toy):
        """Test getting all toys"""
        response = client.get('/api/inventory',
            headers={'Authorization': f'Bearer {customer_token}'}
        )
        
        assert response.status_code == 200
        assert response.json['success'] is True
        assert len(response.json['data']) > 0
    
    def test_get_toy_by_id(self, client, customer_token, sample_toy):
        """Test getting single toy"""
        response = client.get(f'/api/inventory/{sample_toy}',
            headers={'Authorization': f'Bearer {customer_token}'}
        )
        
        assert response.status_code == 200
        assert response.json['success'] is True
        assert response.json['data']['name'] == 'Robot Toy'
    
    def test_update_toy(self, client, admin_token, sample_toy):
        """Test updating toy"""
        response = client.put(f'/api/inventory/{sample_toy}',
            headers={'Authorization': f'Bearer {admin_token}'},
            json={
                'name': 'Updated Robot',
                'price': 34.99
            }
        )
        
        assert response.status_code == 200
        assert response.json['success'] is True
        assert response.json['data']['name'] == 'Updated Robot'
        assert response.json['data']['price'] == 34.99
    
    def test_low_stock_alert(self, client, admin_token, sample_category):
        """Test low stock detection"""
        # Create toy with low stock
        client.post('/api/inventory',
            headers={'Authorization': f'Bearer {admin_token}'},
            json={
                'category_id': sample_category,
                'name': 'Low Stock Toy',
                'price': 9.99,
                'stock': 5,
                'attributes': {}
            }
        )
        
        # Get low stock items
        response = client.get('/api/inventory/low-stock',
            headers={'Authorization': f'Bearer {admin_token}'}
        )
        
        assert response.status_code == 200
        assert response.json['success'] is True
        assert len(response.json['data']) > 0
    
    def test_search_toys(self, client, customer_token, sample_toy):
        """Test toy search"""
        response = client.get('/api/inventory?search=Robot',
            headers={'Authorization': f'Bearer {customer_token}'}
        )
        
        assert response.status_code == 200
        assert response.json['success'] is True
        assert len(response.json['data']) > 0


class TestCartManagement:
    """Test cart operations"""
    
    def test_add_to_cart(self, client, customer_token, sample_toy):
        """Test adding item to cart"""
        response = client.post('/api/cart/add',
            headers={'Authorization': f'Bearer {customer_token}'},
            json={
                'toy_id': sample_toy,
                'quantity': 2
            }
        )
        
        assert response.status_code == 200
        assert response.json['success'] is True
        assert response.json['data']['item_count'] == 1
        assert response.json['data']['total'] > 0
    
    def test_get_cart(self, client, customer_token, sample_toy):
        """Test getting user cart"""
        # Add item first
        client.post('/api/cart/add',
            headers={'Authorization': f'Bearer {customer_token}'},
            json={'toy_id': sample_toy, 'quantity': 1}
        )
        
        # Get cart
        response = client.get('/api/cart',
            headers={'Authorization': f'Bearer {customer_token}'}
        )
        
        assert response.status_code == 200
        assert response.json['success'] is True
        assert response.json['data']['item_count'] == 1
    
    def test_update_cart_quantity(self, client, customer_token, sample_toy, app):
        """Test updating cart item quantity"""
        # Add item
        client.post('/api/cart/add',
            headers={'Authorization': f'Bearer {customer_token}'},
            json={'toy_id': sample_toy, 'quantity': 1}
        )
        
        # Get cart_id
        with app.app_context():
            cart_item = Cart.query.first()
            cart_id = cart_item.cart_id
        
        # Update quantity
        response = client.put(f'/api/cart/{cart_id}',
            headers={'Authorization': f'Bearer {customer_token}'},
            json={'quantity': 3}
        )
        
        assert response.status_code == 200
        assert response.json['success'] is True
    
    def test_remove_from_cart(self, client, customer_token, sample_toy, app):
        """Test removing item from cart"""
        # Add item
        client.post('/api/cart/add',
            headers={'Authorization': f'Bearer {customer_token}'},
            json={'toy_id': sample_toy, 'quantity': 1}
        )
        
        # Get cart_id
        with app.app_context():
            cart_item = Cart.query.first()
            cart_id = cart_item.cart_id
        
        # Remove item
        response = client.delete(f'/api/cart/{cart_id}',
            headers={'Authorization': f'Bearer {customer_token}'}
        )
        
        assert response.status_code == 200
        assert response.json['success'] is True
        assert response.json['data']['item_count'] == 0
    
    def test_insufficient_stock(self, client, customer_token, sample_toy):
        """Test adding more items than available stock"""
        response = client.post('/api/cart/add',
            headers={'Authorization': f'Bearer {customer_token}'},
            json={
                'toy_id': sample_toy,
                'quantity': 1000  # More than stock
            }
        )
        
        assert response.status_code == 400
        assert response.json['success'] is False
        assert 'stock' in response.json['message'].lower()


class TestOrderProcessing:
    """Test order checkout and management"""
    
    def test_checkout_success(self, client, customer_token, sample_toy, app):
        """Test successful checkout"""
        # Add item to cart
        client.post('/api/cart/add',
            headers={'Authorization': f'Bearer {customer_token}'},
            json={'toy_id': sample_toy, 'quantity': 2}
        )
        
        # Get initial stock
        with app.app_context():
            toy = Toy.query.get(sample_toy)
            initial_stock = toy.stock
        
        # Checkout
        response = client.post('/api/orders/checkout',
            headers={'Authorization': f'Bearer {customer_token}'},
            json={'shipping_address': '789 Test St, Test City'}
        )
        
        assert response.status_code == 201
        assert response.json['success'] is True
        assert 'order_id' in response.json['data']
        
        # Verify stock decreased
        with app.app_context():
            toy = Toy.query.get(sample_toy)
            assert toy.stock == initial_stock - 2
        
        # Verify cart is empty
        cart_response = client.get('/api/cart',
            headers={'Authorization': f'Bearer {customer_token}'}
        )
        assert cart_response.json['data']['item_count'] == 0
    
    def test_checkout_empty_cart(self, client, customer_token):
        """Test checkout with empty cart"""
        response = client.post('/api/orders/checkout',
            headers={'Authorization': f'Bearer {customer_token}'},
            json={'shipping_address': '789 Test St'}
        )
        
        assert response.status_code == 400
        assert response.json['success'] is False
        assert 'empty' in response.json['message'].lower()
    
    def test_get_order_history(self, client, customer_token, sample_toy):
        """Test getting order history"""
        # Create an order first
        client.post('/api/cart/add',
            headers={'Authorization': f'Bearer {customer_token}'},
            json={'toy_id': sample_toy, 'quantity': 1}
        )
        
        client.post('/api/orders/checkout',
            headers={'Authorization': f'Bearer {customer_token}'},
            json={'shipping_address': '789 Test St'}
        )
        
        # Get order history
        response = client.get('/api/orders',
            headers={'Authorization': f'Bearer {customer_token}'}
        )
        
        assert response.status_code == 200
        assert response.json['success'] is True
        assert len(response.json['data']) > 0
    
    def test_get_order_details(self, client, customer_token, sample_toy, app):
        """Test getting single order details"""
        # Create order
        client.post('/api/cart/add',
            headers={'Authorization': f'Bearer {customer_token}'},
            json={'toy_id': sample_toy, 'quantity': 1}
        )
        
        checkout_response = client.post('/api/orders/checkout',
            headers={'Authorization': f'Bearer {customer_token}'},
            json={'shipping_address': '789 Test St'}
        )
        
        order_id = checkout_response.json['data']['order_id']
        
        # Get order details
        response = client.get(f'/api/orders/{order_id}',
            headers={'Authorization': f'Bearer {customer_token}'}
        )
        
        assert response.status_code == 200
        assert response.json['success'] is True
        assert response.json['data']['order_id'] == order_id
        assert len(response.json['data']['items']) > 0
    
    def test_update_order_status_admin(self, client, admin_token, customer_token, sample_toy, app):
        """Test admin updating order status"""
        # Customer creates order
        client.post('/api/cart/add',
            headers={'Authorization': f'Bearer {customer_token}'},
            json={'toy_id': sample_toy, 'quantity': 1}
        )
        
        checkout_response = client.post('/api/orders/checkout',
            headers={'Authorization': f'Bearer {customer_token}'},
            json={'shipping_address': '789 Test St'}
        )
        
        order_id = checkout_response.json['data']['order_id']
        
        # Admin updates status
        response = client.put(f'/api/orders/{order_id}/status',
            headers={'Authorization': f'Bearer {admin_token}'},
            json={'status': 'shipped'}
        )
        
        assert response.status_code == 200
        assert response.json['success'] is True
        assert response.json['data']['status'] == 'shipped'
    
    def test_customer_cannot_update_order_status(self, client, customer_token, sample_toy):
        """Test customer cannot update order status"""
        # Create order
        client.post('/api/cart/add',
            headers={'Authorization': f'Bearer {customer_token}'},
            json={'toy_id': sample_toy, 'quantity': 1}
        )
        
        checkout_response = client.post('/api/orders/checkout',
            headers={'Authorization': f'Bearer {customer_token}'},
            json={'shipping_address': '789 Test St'}
        )
        
        order_id = checkout_response.json['data']['order_id']
        
        # Try to update status
        response = client.put(f'/api/orders/{order_id}/status',
            headers={'Authorization': f'Bearer {customer_token}'},
            json={'status': 'shipped'}
        )
        
        assert response.status_code == 403
        assert response.json['success'] is False


class TestEndToEndScenario:
    """Test complete user journey"""
    
    def test_complete_shopping_flow(self, client, customer_token, admin_token, sample_category, app):
        """Test complete flow: browse -> add to cart -> checkout -> view order"""
        
        # Admin adds toys
        toy1_response = client.post('/api/inventory',
            headers={'Authorization': f'Bearer {admin_token}'},
            json={
                'category_id': sample_category,
                'name': 'Toy Car',
                'price': 15.99,
                'stock': 20,
                'attributes': {'color': 'red'}
            }
        )
        toy1_id = toy1_response.json['data']['toy_id']
        
        toy2_response = client.post('/api/inventory',
            headers={'Authorization': f'Bearer {admin_token}'},
            json={
                'category_id': sample_category,
                'name': 'Toy Plane',
                'price': 25.99,
                'stock': 15,
                'attributes': {'color': 'blue'}
            }
        )
        toy2_id = toy2_response.json['data']['toy_id']
        
        # Customer browses toys
        browse_response = client.get('/api/inventory',
            headers={'Authorization': f'Bearer {customer_token}'}
        )
        assert browse_response.status_code == 200
        assert len(browse_response.json['data']) >= 2
        
        # Customer adds toys to cart
        client.post('/api/cart/add',
            headers={'Authorization': f'Bearer {customer_token}'},
            json={'toy_id': toy1_id, 'quantity': 2}
        )
        
        client.post('/api/cart/add',
            headers={'Authorization': f'Bearer {customer_token}'},
            json={'toy_id': toy2_id, 'quantity': 1}
        )
        
        # Customer views cart
        cart_response = client.get('/api/cart',
            headers={'Authorization': f'Bearer {customer_token}'}
        )
        assert cart_response.json['data']['item_count'] == 2
        expected_total = (15.99 * 2) + (25.99 * 1)
        assert abs(cart_response.json['data']['total'] - expected_total) < 0.01
        
        # Customer checks out
        checkout_response = client.post('/api/orders/checkout',
            headers={'Authorization': f'Bearer {customer_token}'},
            json={'shipping_address': '123 Main St, Test City, 12345'}
        )
        assert checkout_response.status_code == 201
        order_id = checkout_response.json['data']['order_id']
        
        # Customer views order history
        history_response = client.get('/api/orders',
            headers={'Authorization': f'Bearer {customer_token}'}
        )
        assert len(history_response.json['data']) == 1
        
        # Customer views order details
        order_response = client.get(f'/api/orders/{order_id}',
            headers={'Authorization': f'Bearer {customer_token}'}
        )
        assert order_response.json['data']['status'] == 'pending'
        assert len(order_response.json['data']['items']) == 2
        
        # Admin updates order status
        status_response = client.put(f'/api/orders/{order_id}/status',
            headers={'Authorization': f'Bearer {admin_token}'},
            json={'status': 'shipped'}
        )
        assert status_response.json['data']['status'] == 'shipped'
        
        # Verify stock was decremented
        with app.app_context():
            toy1 = Toy.query.get(toy1_id)
            toy2 = Toy.query.get(toy2_id)
            assert toy1.stock == 18  # 20 - 2
            assert toy2.stock == 14  # 15 - 1


if __name__ == '__main__':
    pytest.main([__file__, '-v'])
