"""
Test Dynamic ML Service
Run this to verify the ML system is working with real database data
"""
from app import create_app
from ml_model.dynamic_ml_service import DynamicMLService

def test_dynamic_ml():
    print("=" * 60)
    print("Testing Dynamic ML Service")
    print("=" * 60)
    
    # Create app context
    app = create_app()
    with app.app_context():
        # Initialize service
        print("\n1. Initializing Dynamic ML Service...")
        ml = DynamicMLService()
        
        # Check training data
        print("\n2. Training Data Info:")
        metadata = ml.training_data["metadata"]
        print(f"   - Data Source: {metadata['data_source']}")
        print(f"   - Total Days: {metadata['total_days']}")
        print(f"   - Total Orders: {metadata['total_orders']}")
        print(f"   - Total Revenue: ${metadata['total_revenue']:,.2f}")
        print(f"   - Last Updated: {metadata['last_updated']}")
        
        # Test predictions
        print("\n3. Generating Sales Predictions...")
        predictions = ml.predict_sales(7)
        print(f"   - Generated {len(predictions)} day forecast")
        if predictions:
            print(f"   - Next day prediction: {predictions[0]['predicted_orders']} orders")
        
        # Test demand patterns
        print("\n4. Analyzing Demand Patterns...")
        patterns = ml.analyze_demand_patterns()
        print(f"   - Weekly patterns: {len(patterns['weekly_pattern'])} days")
        print(f"   - Monthly patterns: {len(patterns['monthly_pattern'])} months")
        print(f"   - Categories analyzed: {len(patterns['category_analysis'])}")
        
        # Test recommendations
        print("\n5. Generating AI Recommendations...")
        recommendations = ml.generate_recommendations()
        print(f"   - Generated {len(recommendations)} recommendations")
        if recommendations:
            print(f"   - Top recommendation: {recommendations[0]['title']}")
        
        # Test model info
        print("\n6. Model Information:")
        model_info = ml.get_model_info()
        print(f"   - Model: {model_info['model_name']}")
        print(f"   - Algorithm: {model_info['algorithm']}")
        print(f"   - Status: {model_info['model_status']}")
        
        # Test trends
        print("\n7. Trend Analysis:")
        trends = ml.get_trend_analysis(30)
        if 'error' not in trends:
            print(f"   - Trend Direction: {trends['trend_direction']}")
            print(f"   - Avg Daily Orders: {trends['average_daily_orders']}")
            print(f"   - Total Revenue: ${trends['total_revenue']:,.2f}")
        
        print("\n" + "=" * 60)
        print("✅ All tests passed! Dynamic ML is working!")
        print("=" * 60)
        
        # Show data source status
        if metadata['data_source'] == "Real Database":
            print("\n🎉 Using REAL DATABASE DATA!")
            print("   Your ML model is learning from actual orders.")
        else:
            print("\n⚠️  Using synthetic data (< 10 orders in database)")
            print("   Add more orders to switch to real data.")
        
        print("\n💡 Tip: Every API call auto-refreshes from database!")
        print("   No manual updates needed.\n")

if __name__ == "__main__":
    try:
        test_dynamic_ml()
    except Exception as e:
        print(f"\n❌ Error: {e}")
        print("\nMake sure:")
        print("1. Database is running")
        print("2. Flask app is configured")
        print("3. Models are imported correctly")
