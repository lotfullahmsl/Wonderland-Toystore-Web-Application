"""
AI Routes - API endpoints for AI Insights
"""
from flask import Blueprint
from app.controllers import ai_controller

ai_bp = Blueprint('ai', __name__, url_prefix='/api/ai')

# Get sales predictions
ai_bp.route('/predictions', methods=['GET'])(ai_controller.get_sales_predictions)

# Get demand patterns
ai_bp.route('/patterns', methods=['GET'])(ai_controller.get_demand_patterns)

# Get AI recommendations
ai_bp.route('/recommendations', methods=['GET'])(ai_controller.get_ai_recommendations)

# Get model information
ai_bp.route('/model-info', methods=['GET'])(ai_controller.get_model_info)

# Get trend analysis
ai_bp.route('/trends', methods=['GET'])(ai_controller.get_trend_analysis)

# Get complete insights (all data in one call)
ai_bp.route('/insights', methods=['GET'])(ai_controller.get_complete_insights)
