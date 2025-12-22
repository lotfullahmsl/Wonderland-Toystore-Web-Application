"""
Flask Application Factory
"""
from flask import Flask
from flask_sqlalchemy import SQLAlchemy
from flask_jwt_extended import JWTManager
from flask_bcrypt import Bcrypt
from flask_mail import Mail
from flask_cors import CORS
from app.config import config

# Initialize extensions
db = SQLAlchemy()
jwt = JWTManager()
bcrypt = Bcrypt()
mail = Mail()

def create_app(config_name='development'):
    """
    Application factory pattern
    """
    app = Flask(__name__)
    
    # Load configuration
    app.config.from_object(config[config_name])
    
    # Initialize extensions
    db.init_app(app)
    jwt.init_app(app)
    bcrypt.init_app(app)
    mail.init_app(app)
    
    # Configure CORS to allow all origins and methods
    CORS(app, 
         resources={r"/api/*": {"origins": "*"}},
         allow_headers=["Content-Type", "Authorization"],
         methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
         supports_credentials=True)
    
    # Register error handlers for JWT
    @jwt.expired_token_loader
    def expired_token_callback(jwt_header, jwt_payload):
        from flask import jsonify
        return jsonify({
            'success': False,
            'message': 'Token has expired',
            'error_code': 'TOKEN_EXPIRED'
        }), 401
    
    @jwt.invalid_token_loader
    def invalid_token_callback(error):
        from flask import jsonify
        return jsonify({
            'success': False,
            'message': 'Invalid token',
            'error_code': 'INVALID_TOKEN'
        }), 401
    
    @jwt.unauthorized_loader
    def unauthorized_callback(error):
        from flask import jsonify
        return jsonify({
            'success': False,
            'message': 'Missing authorization token',
            'error_code': 'MISSING_TOKEN'
        }), 401
    
    # Register blueprints (routes)
    with app.app_context():
        from app.routes import (auth_routes, product_routes, inventory_routes, cart_routes, 
                                order_routes, report_routes, promo_routes, loyalty_routes,
                                supplier_routes, purchase_order_routes, analytics_routes, ai_routes, review_routes)
        
        app.register_blueprint(auth_routes.bp)
        app.register_blueprint(product_routes.bp)  # Customer-facing products
        app.register_blueprint(inventory_routes.bp)  # Admin-only inventory
        app.register_blueprint(cart_routes.bp)
        app.register_blueprint(order_routes.bp)
        app.register_blueprint(report_routes.bp)
        app.register_blueprint(promo_routes.bp)
        app.register_blueprint(loyalty_routes.bp)
        app.register_blueprint(supplier_routes.supplier_bp)
        app.register_blueprint(purchase_order_routes.purchase_order_bp)
        app.register_blueprint(analytics_routes.analytics_bp)
        app.register_blueprint(ai_routes.ai_bp)
        app.register_blueprint(review_routes.bp)
        
        # Create database tables
        db.create_all()
    
    return app
