"""
Authentication Service - Business logic for user authentication
"""
from app import db, bcrypt
from app.models.user import User
from flask_jwt_extended import create_access_token
from app.services.loyalty_service import LoyaltyService
import re

class AuthService:
    """Service class for authentication operations"""
    
    @staticmethod
    def validate_email(email):
        """Validate email format"""
        pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
        return re.match(pattern, email) is not None
    
    @staticmethod
    def validate_password_strength(password):
        """
        Validate password strength:
        - Minimum 8 characters
        - At least one uppercase letter
        - At least one lowercase letter
        - At least one number
        """
        if len(password) < 8:
            return False, "Password must be at least 8 characters long"
        
        if not re.search(r'[A-Z]', password):
            return False, "Password must contain at least one uppercase letter"
        
        if not re.search(r'[a-z]', password):
            return False, "Password must contain at least one lowercase letter"
        
        if not re.search(r'\d', password):
            return False, "Password must contain at least one number"
        
        return True, "Password is strong"
    
    @staticmethod
    def register_user(email, password, name=None, address=None, role='customer'):
        """
        Register a new user
        FR3.1: User Registration
        """
        # Validate email format
        if not AuthService.validate_email(email):
            return None, "Invalid email format"
        
        # Check if user already exists
        existing_user = User.query.filter_by(email=email).first()
        if existing_user:
            return None, "Email already registered"
        
        # Validate password strength
        is_valid, message = AuthService.validate_password_strength(password)
        if not is_valid:
            return None, message
        
        # Hash password (BCrypt with 12 rounds)
        hashed_password = bcrypt.generate_password_hash(password).decode('utf-8')
        
        # Create new user
        new_user = User(
            email=email,
            password=hashed_password,
            name=name,
            address=address,
            role=role
        )
        
        try:
            db.session.add(new_user)
            db.session.commit()
            
            # Initialize loyalty account for new user
            LoyaltyService.initialize_loyalty_account(new_user.user_id)
            
            return new_user, "User registered successfully"
        except Exception as e:
            db.session.rollback()
            return None, f"Registration failed: {str(e)}"
    
    @staticmethod
    def login_user(email, password):
        """
        Authenticate user and generate JWT token
        FR3.2: User Login
        """
        # Find user by email
        user = User.query.filter_by(email=email).first()
        
        if not user:
            return None, None, "Invalid email or password"
        
        # Verify password
        if not bcrypt.check_password_hash(user.password, password):
            return None, None, "Invalid email or password"
        
        # Generate JWT token (24-hour expiration)
        # Convert user_id to string as JWT requires string identity
        access_token = create_access_token(
            identity=str(user.user_id),
            additional_claims={'role': user.role}
        )
        
        return user, access_token, "Login successful"
    
    @staticmethod
    def get_user_by_id(user_id):
        """Get user by ID"""
        return User.query.get(user_id)
    
    @staticmethod
    def update_profile(user_id, name=None, address=None):
        """
        Update user profile
        FR3.4: Update User Profile
        """
        user = User.query.get(user_id)
        
        if not user:
            return None, "User not found"
        
        if name is not None:
            user.name = name
        if address is not None:
            user.address = address
        
        try:
            db.session.commit()
            return user, "Profile updated successfully"
        except Exception as e:
            db.session.rollback()
            return None, f"Update failed: {str(e)}"
    
    @staticmethod
    def change_password(user_id, current_password, new_password):
        """
        Change user password
        FR3.4: Change Password
        """
        user = User.query.get(user_id)
        
        if not user:
            return False, "User not found"
        
        # Verify current password
        if not bcrypt.check_password_hash(user.password, current_password):
            return False, "Current password is incorrect"
        
        # Validate new password strength
        is_valid, message = AuthService.validate_password_strength(new_password)
        if not is_valid:
            return False, message
        
        # Hash new password
        hashed_password = bcrypt.generate_password_hash(new_password).decode('utf-8')
        user.password = hashed_password
        
        try:
            db.session.commit()
            return True, "Password changed successfully"
        except Exception as e:
            db.session.rollback()
            return False, f"Password change failed: {str(e)}"
