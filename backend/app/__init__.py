# Flask application factory
from flask import Flask
from flask_sqlalchemy import SQLAlchemy
from flask_bcrypt import Bcrypt
from flask_jwt_extended import JWTManager
from flask_mail import Mail
from flask_cors import CORS
from flask_socketio import SocketIO

# Initialize extensions
db = SQLAlchemy()
bcrypt = Bcrypt()
jwt = JWTManager()
mail = Mail()
socketio = SocketIO()

def create_app(config_name='development'):
    """Create and configure Flask application"""
    app = Flask(__name__)
    
    # Load configuration
    app.config.from_object(f'app.config.{config_name.capitalize()}Config')
    
    # Initialize extensions
    db.init_app(app)
    bcrypt.init_app(app)
    jwt.init_app(app)
    mail.init_app(app)
    CORS(app)
    socketio.init_app(app, cors_allowed_origins="*")
    
    # Register blueprints
    from app.routes import auth_routes, inventory_routes, order_routes, cart_routes
    from app.routes import report_routes, promo_routes, loyalty_routes, supplier_routes
    from app.routes import ai_insights_routes, admin_routes
    
    app.register_blueprint(auth_routes.bp)
    app.register_blueprint(inventory_routes.bp)
    app.register_blueprint(order_routes.bp)
    app.register_blueprint(cart_routes.bp)
    app.register_blueprint(report_routes.bp)
    app.register_blueprint(promo_routes.bp)
    app.register_blueprint(loyalty_routes.bp)
    app.register_blueprint(supplier_routes.bp)
    app.register_blueprint(ai_insights_routes.bp)
    app.register_blueprint(admin_routes.bp)
    
    return app
