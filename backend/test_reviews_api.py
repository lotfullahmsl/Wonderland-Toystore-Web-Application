"""
Test script for Reviews API
Run this after starting the Flask server to test review endpoints
"""
import requests
import json

BASE_URL = "http://localhost:5000/api"

def test_reviews():
    print("=" * 50)
    print("Testing Reviews API")
    print("=" * 50)
    
    # Test 1: Get reviews for a toy (should work without auth)
    print("\n1. Getting reviews for toy_id=1...")
    response = requests.get(f"{BASE_URL}/reviews/toy/1")
    print(f"Status: {response.status_code}")
    print(f"Response: {json.dumps(response.json(), indent=2)}")
    
    # Test 2: Get rating summary for a toy
    print("\n2. Getting rating summary for toy_id=1...")
    response = requests.get(f"{BASE_URL}/reviews/toy/1/summary")
    print(f"Status: {response.status_code}")
    print(f"Response: {json.dumps(response.json(), indent=2)}")
    
    print("\n" + "=" * 50)
    print("Note: To test creating reviews, you need to:")
    print("1. Login as a user to get JWT token")
    print("2. Use the token in Authorization header")
    print("3. POST to /api/reviews with toy_id, rating, comment")
    print("=" * 50)

if __name__ == "__main__":
    try:
        test_reviews()
    except requests.exceptions.ConnectionError:
        print("ERROR: Could not connect to Flask server.")
        print("Make sure the backend is running on http://localhost:5000")
    except Exception as e:
        print(f"ERROR: {e}")
