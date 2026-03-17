"""
Oracle Solutions Backend API Tests
Tests the contact form API endpoints and health check
"""
import pytest
import requests
import os
import time

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', '').rstrip('/')

class TestHealthCheck:
    """Test API health check endpoint"""
    
    def test_api_root_returns_200(self):
        """Test GET /api/ returns 200 with correct message"""
        response = requests.get(f"{BASE_URL}/api/")
        assert response.status_code == 200
        data = response.json()
        assert "message" in data
        assert data["message"] == "Oracle Solutions API"
        print(f"✓ API root returns: {data}")


class TestContactForm:
    """Test contact form submission endpoints"""
    
    def test_contact_submit_success(self):
        """Test POST /api/contact with valid data returns 200"""
        payload = {
            "name": "TEST_AutomatedTest User",
            "email": "test_automated@example.com",
            "phone": "+1234567890",
            "message": "This is a test message from pytest automated testing."
        }
        response = requests.post(f"{BASE_URL}/api/contact", json=payload)
        
        # Status assertion
        assert response.status_code == 200
        
        # Data assertions
        data = response.json()
        assert "id" in data, "Response should contain an id"
        assert data["name"] == payload["name"]
        assert data["email"] == payload["email"]
        assert data["phone"] == payload["phone"]
        assert payload["message"] in data["message"]
        assert data["status"] == "new"
        assert "created_at" in data
        print(f"✓ Contact form submission successful, id: {data['id']}")
        
        return data["id"]
    
    def test_contact_submit_missing_name(self):
        """Test POST /api/contact with missing name returns 422"""
        payload = {
            "email": "test@example.com",
            "phone": "+1234567890",
            "message": "Test message"
        }
        response = requests.post(f"{BASE_URL}/api/contact", json=payload)
        assert response.status_code == 422, f"Expected 422, got {response.status_code}"
        print("✓ Missing name returns 422 validation error")
    
    def test_contact_submit_missing_email(self):
        """Test POST /api/contact with missing email returns 422"""
        payload = {
            "name": "Test User",
            "phone": "+1234567890",
            "message": "Test message"
        }
        response = requests.post(f"{BASE_URL}/api/contact", json=payload)
        assert response.status_code == 422, f"Expected 422, got {response.status_code}"
        print("✓ Missing email returns 422 validation error")
    
    def test_contact_submit_invalid_email(self):
        """Test POST /api/contact with invalid email returns 422"""
        payload = {
            "name": "Test User",
            "email": "invalid-email",
            "phone": "+1234567890",
            "message": "Test message"
        }
        response = requests.post(f"{BASE_URL}/api/contact", json=payload)
        assert response.status_code == 422, f"Expected 422, got {response.status_code}"
        print("✓ Invalid email returns 422 validation error")
    
    def test_contact_submit_missing_phone(self):
        """Test POST /api/contact with missing phone returns 422"""
        payload = {
            "name": "Test User",
            "email": "test@example.com",
            "message": "Test message"
        }
        response = requests.post(f"{BASE_URL}/api/contact", json=payload)
        assert response.status_code == 422, f"Expected 422, got {response.status_code}"
        print("✓ Missing phone returns 422 validation error")
    
    def test_contact_submit_missing_message(self):
        """Test POST /api/contact with missing message returns 422"""
        payload = {
            "name": "Test User",
            "email": "test@example.com",
            "phone": "+1234567890"
        }
        response = requests.post(f"{BASE_URL}/api/contact", json=payload)
        assert response.status_code == 422, f"Expected 422, got {response.status_code}"
        print("✓ Missing message returns 422 validation error")
    
    def test_contact_submit_message_too_short(self):
        """Test POST /api/contact with message too short returns 422"""
        payload = {
            "name": "Test User",
            "email": "test@example.com",
            "phone": "+1234567890",
            "message": "Short"  # Less than 10 characters
        }
        response = requests.post(f"{BASE_URL}/api/contact", json=payload)
        assert response.status_code == 422, f"Expected 422, got {response.status_code}"
        print("✓ Message too short returns 422 validation error")
    
    def test_get_contact_submissions(self):
        """Test GET /api/contact returns list of submissions"""
        response = requests.get(f"{BASE_URL}/api/contact")
        
        # Status assertion
        assert response.status_code == 200
        
        # Data assertions
        data = response.json()
        assert isinstance(data, list), "Response should be a list"
        print(f"✓ GET /api/contact returns {len(data)} submissions")
        
        # Verify structure of returned items if any exist
        if len(data) > 0:
            item = data[0]
            assert "id" in item
            assert "name" in item
            assert "email" in item
            assert "phone" in item
            assert "message" in item
            assert "created_at" in item
            assert "status" in item
            print(f"✓ First submission has correct structure")


class TestStatusEndpoint:
    """Test status check endpoints"""
    
    def test_create_status_check(self):
        """Test POST /api/status creates a status check"""
        payload = {
            "client_name": "TEST_Pytest Client"
        }
        response = requests.post(f"{BASE_URL}/api/status", json=payload)
        
        # Status assertion
        assert response.status_code == 200
        
        # Data assertions
        data = response.json()
        assert "id" in data
        assert data["client_name"] == payload["client_name"]
        assert "timestamp" in data
        print(f"✓ Status check created with id: {data['id']}")
        
        return data["id"]
    
    def test_get_status_checks(self):
        """Test GET /api/status returns list of status checks"""
        response = requests.get(f"{BASE_URL}/api/status")
        
        # Status assertion
        assert response.status_code == 200
        
        # Data assertions
        data = response.json()
        assert isinstance(data, list), "Response should be a list"
        print(f"✓ GET /api/status returns {len(data)} status checks")


class TestIntegration:
    """Integration tests - create and verify"""
    
    def test_contact_submission_persists(self):
        """Test that contact submissions are persisted to database"""
        # Create a unique test submission
        unique_id = f"TEST_{int(time.time())}"
        payload = {
            "name": f"{unique_id}_User",
            "email": f"{unique_id}@example.com",
            "phone": "+9876543210",
            "message": f"Integration test message {unique_id}"
        }
        
        # Submit
        create_response = requests.post(f"{BASE_URL}/api/contact", json=payload)
        assert create_response.status_code == 200
        created = create_response.json()
        submission_id = created["id"]
        print(f"✓ Created submission with id: {submission_id}")
        
        # Verify by getting all submissions and finding this one
        get_response = requests.get(f"{BASE_URL}/api/contact")
        assert get_response.status_code == 200
        submissions = get_response.json()
        
        # Find our submission
        found = None
        for sub in submissions:
            if sub["id"] == submission_id:
                found = sub
                break
        
        assert found is not None, f"Submission {submission_id} not found in list"
        assert found["name"] == payload["name"]
        assert found["email"] == payload["email"]
        print(f"✓ Submission verified in database")


if __name__ == "__main__":
    pytest.main([__file__, "-v", "--tb=short"])
