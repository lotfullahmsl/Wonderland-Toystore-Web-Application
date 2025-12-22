"""
Generate 730 days of realistic training data for ML model
This creates a 2000+ line JSON file with comprehensive sales data
"""
import json
import random
from datetime import datetime, timedelta

def generate_training_data():
    """Generate comprehensive training dataset"""
    
    data = {
        "metadata": {
            "dataset_name": "Wonderland Toystore Historical Sales Data",
            "period": "2023-01-01 to 2024-12-31",
            "total_days": 730,
            "total_orders": 0,
            "total_revenue": 0.0,
            "categories": ["Action Figures", "Dolls", "Educational", "Electronic", "Plush", "Puzzles"],
            "generated_for": "ML Model Training - Sales Prediction & Demand Forecasting",
            "description": "2 years of daily sales data with realistic patterns including weekday/weekend variations, seasonal trends, and category breakdowns"
        },
        "daily_sales": []
    }
    
    start_date = datetime(2023, 1, 1)
    categories = data["metadata"]["categories"]
    total_orders = 0
    total_revenue = 0.0
    
    for day_num in range(730):
        current_date = start_date + timedelta(days=day_num)
        
        # Base orders with growth trend
        base_orders = 12 + (day_num / 730) * 8  # Growth from 12 to 20 orders/day
        
        # Day of week pattern (weekends higher)
        day_of_week = current_date.weekday()
        if day_of_week >= 5:  # Weekend
            base_orders *= 1.5
        elif day_of_week == 4:  # Friday
            base_orders *= 1.2
        
        # Monthly seasonality
        month = current_date.month
        if month in [11, 12]:  # Holiday season
            base_orders *= 1.8
        elif month in [6, 7, 8]:  # Summer
            base_orders *= 1.3
        elif month == 2:  # Valentine's Day
            base_orders *= 1.15
        elif month == 9:  # Back to school
            base_orders *= 1.25
        
        # Add randomness
        random.seed(day_num + 1000)  # Consistent randomness
        orders = int(base_orders * random.uniform(0.85, 1.15))
        orders = max(5, min(35, orders))  # Clamp between 5-35
        
        # Calculate revenue (average $120 per order with variation)
        revenue = round(orders * random.uniform(105, 135), 2)
        
        # Category breakdown - realistic distribution
        category_breakdown = {}
        remaining = orders
        
        # Distribute orders across categories with realistic weights
        weights = {
            "Action Figures": 0.20,
            "Dolls": 0.18,
            "Educational": 0.16,
            "Electronic": 0.22,
            "Plush": 0.14,
            "Puzzles": 0.10
        }
        
        for i, cat in enumerate(categories):
            if i == len(categories) - 1:
                # Last category gets remaining
                category_breakdown[cat] = remaining
            else:
                # Allocate based on weight with some randomness
                expected = int(orders * weights[cat] * random.uniform(0.8, 1.2))
                count = min(expected, remaining - (len(categories) - i - 1))
                count = max(1, count)  # At least 1
                category_breakdown[cat] = count
                remaining -= count
        
        # Add to totals
        total_orders += orders
        total_revenue += revenue
        
        # Create daily record
        daily_record = {
            "date": current_date.strftime("%Y-%m-%d"),
            "day_of_week": current_date.strftime("%A"),
            "orders": orders,
            "revenue": revenue,
            "average_order_value": round(revenue / orders, 2),
            "category_breakdown": category_breakdown
        }
        
        data["daily_sales"].append(daily_record)
    
    # Update metadata with actual totals
    data["metadata"]["total_orders"] = total_orders
    data["metadata"]["total_revenue"] = round(total_revenue, 2)
    data["metadata"]["average_daily_orders"] = round(total_orders / 730, 2)
    data["metadata"]["average_daily_revenue"] = round(total_revenue / 730, 2)
    
    return data

if __name__ == "__main__":
    print("Generating training data...")
    data = generate_training_data()
    
    # Save to file
    with open('training_data.json', 'w') as f:
        json.dump(data, f, indent=2)
    
    print(f"✓ Generated {len(data['daily_sales'])} days of training data")
    print(f"✓ Total orders: {data['metadata']['total_orders']}")
    print(f"✓ Total revenue: ${data['metadata']['total_revenue']:,.2f}")
    print(f"✓ File size: ~{len(json.dumps(data)) / 1024:.1f} KB")
    print(f"✓ Lines: ~{len(json.dumps(data, indent=2).split(chr(10)))}")
    print("✓ Training data saved to training_data.json")
