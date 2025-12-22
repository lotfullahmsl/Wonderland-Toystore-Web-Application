"""
AI Controller - Handles AI Insights and ML predictions
Uses Dynamic ML Service that learns from real database data
"""
from flask import jsonify
from ml_model.dynamic_ml_service import DynamicMLService

# Initialize dynamic ML service
ml_service = DynamicMLService()

def get_sales_predictions():
    """Get AI-powered sales predictions for next 30 days"""
    try:
        days_ahead = 30
        predictions = ml_service.predict_sales(days_ahead)
        
        return jsonify({
            'success': True,
            'data': predictions,
            'model_accuracy': ml_service.model_accuracy,
            'message': f'Sales predictions generated for next {days_ahead} days'
        }), 200
    except Exception as e:
        return jsonify({
            'success': False,
            'message': f'Failed to generate predictions: {str(e)}'
        }), 500

def get_demand_patterns():
    """Get demand pattern analysis"""
    try:
        patterns = ml_service.analyze_demand_patterns()
        
        return jsonify({
            'success': True,
            'data': patterns,
            'message': 'Demand patterns analyzed successfully'
        }), 200
    except Exception as e:
        return jsonify({
            'success': False,
            'message': f'Failed to analyze patterns: {str(e)}'
        }), 500

def get_ai_recommendations():
    """Get AI-generated business recommendations"""
    try:
        recommendations = ml_service.generate_recommendations()
        
        return jsonify({
            'success': True,
            'data': recommendations,
            'message': 'AI recommendations generated successfully'
        }), 200
    except Exception as e:
        return jsonify({
            'success': False,
            'message': f'Failed to generate recommendations: {str(e)}'
        }), 500

def get_model_info():
    """Get ML model information and accuracy metrics"""
    try:
        model_info = ml_service.get_model_info()
        
        return jsonify({
            'success': True,
            'data': model_info,
            'message': 'Model information retrieved successfully'
        }), 200
    except Exception as e:
        return jsonify({
            'success': False,
            'message': f'Failed to get model info: {str(e)}'
        }), 500

def get_trend_analysis():
    """Get trend analysis for last 90 days"""
    try:
        trends = ml_service.get_trend_analysis(days=90)
        
        return jsonify({
            'success': True,
            'data': trends,
            'message': 'Trend analysis completed successfully'
        }), 200
    except Exception as e:
        return jsonify({
            'success': False,
            'message': f'Failed to analyze trends: {str(e)}'
        }), 500

def get_complete_insights():
    """Get all AI insights in one call (for dashboard) - Auto-refreshes from database"""
    try:
        # Refresh training data from database before generating insights
        ml_service.refresh_training_data()
        
        predictions = ml_service.predict_sales(30)
        patterns = ml_service.analyze_demand_patterns()
        recommendations = ml_service.generate_recommendations()
        trends = ml_service.get_trend_analysis(90)
        model_info = ml_service.get_model_info()
        
        return jsonify({
            'success': True,
            'data': {
                'predictions': predictions,
                'patterns': patterns,
                'recommendations': recommendations,
                'trends': trends,
                'model_info': model_info
            },
            'message': 'Complete AI insights generated from real-time data'
        }), 200
    except Exception as e:
        return jsonify({
            'success': False,
            'message': f'Failed to generate insights: {str(e)}'
        }), 500
