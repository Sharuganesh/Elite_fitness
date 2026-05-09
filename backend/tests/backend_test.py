"""Backend API tests for Elite Fitness Studio.

Covers:
- /api/health
- /api/testimonials
- /api/leads (POST/GET, validation, no _id)
- /api/bookings (POST/GET, validation, no _id)
"""
import os
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL")
if not BASE_URL:
    # Fallback: read from frontend/.env
    env_path = "/app/frontend/.env"
    if os.path.exists(env_path):
        with open(env_path) as f:
            for line in f:
                if line.startswith("REACT_APP_BACKEND_URL="):
                    BASE_URL = line.split("=", 1)[1].strip().strip('"')
                    break

assert BASE_URL, "REACT_APP_BACKEND_URL must be set"
BASE_URL = BASE_URL.rstrip("/")
API = f"{BASE_URL}/api"


@pytest.fixture(scope="module")
def session():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# ---------- Health ----------
class TestHealth:
    def test_health_status(self, session):
        r = session.get(f"{API}/health", timeout=20)
        assert r.status_code == 200, r.text
        data = r.json()
        assert data.get("status") == "healthy"
        assert "service" in data


# ---------- Testimonials ----------
class TestTestimonials:
    def test_get_testimonials(self, session):
        r = session.get(f"{API}/testimonials", timeout=20)
        assert r.status_code == 200, r.text
        data = r.json()
        assert isinstance(data, list)
        assert len(data) >= 10, f"Expected >=10 testimonials, got {len(data)}"
        for t in data:
            assert "name" in t and isinstance(t["name"], str) and t["name"]
            assert "rating" in t and isinstance(t["rating"], int)
            assert 1 <= t["rating"] <= 5
            assert "text" in t and isinstance(t["text"], str) and t["text"]


# ---------- Leads ----------
class TestLeads:
    def test_create_lead_success_and_persist(self, session):
        payload = {
            "name": "TEST_Lead_User",
            "email": "test_lead@example.com",
            "phone": "+919999900001",
            "message": "TEST_lead_message_unique_xyz",
            "interest": "Personal Training",
        }
        r = session.post(f"{API}/leads", json=payload, timeout=20)
        assert r.status_code == 200, r.text
        data = r.json()
        assert "id" in data and isinstance(data["id"], str) and data["id"]
        assert data["name"] == payload["name"]
        assert data["email"] == payload["email"]
        assert data["phone"] == payload["phone"]
        assert data["message"] == payload["message"]
        assert data["interest"] == payload["interest"]
        assert "created_at" in data and data["created_at"]
        assert "_id" not in data

        # Verify GET returns it
        g = session.get(f"{API}/leads", timeout=20)
        assert g.status_code == 200
        rows = g.json()
        assert isinstance(rows, list)
        # No _id should leak
        for row in rows:
            assert "_id" not in row
        match = [r for r in rows if r.get("id") == data["id"]]
        assert len(match) == 1, "Inserted lead not found in GET /api/leads"
        assert match[0]["message"] == payload["message"]

    def test_create_lead_empty_name(self, session):
        payload = {
            "name": "",
            "email": "x@example.com",
            "phone": "+919999900002",
            "message": "",
            "interest": "",
        }
        r = session.post(f"{API}/leads", json=payload, timeout=20)
        assert r.status_code == 400, f"Expected 400, got {r.status_code}: {r.text}"

    def test_create_lead_empty_phone(self, session):
        payload = {
            "name": "TEST_NoPhone",
            "email": "x@example.com",
            "phone": "",
            "message": "",
            "interest": "",
        }
        r = session.post(f"{API}/leads", json=payload, timeout=20)
        assert r.status_code == 400, f"Expected 400, got {r.status_code}: {r.text}"


# ---------- Bookings ----------
class TestBookings:
    def test_create_booking_success_and_persist(self, session):
        payload = {
            "name": "TEST_Booking_User",
            "email": "test_booking@example.com",
            "phone": "+919999900003",
            "preferred_date": "2026-02-15",
            "preferred_time": "06:00 AM",
            "goal": "Weight Loss",
            "plan_interest": "Quarterly",
            "notes": "TEST_booking_notes_unique_abc",
        }
        r = session.post(f"{API}/bookings", json=payload, timeout=20)
        assert r.status_code == 200, r.text
        data = r.json()
        assert "id" in data and data["id"]
        assert data["name"] == payload["name"]
        assert data["preferred_date"] == payload["preferred_date"]
        assert data["preferred_time"] == payload["preferred_time"]
        assert data.get("status") == "pending"
        assert "created_at" in data and data["created_at"]
        assert "_id" not in data

        g = session.get(f"{API}/bookings", timeout=20)
        assert g.status_code == 200
        rows = g.json()
        assert isinstance(rows, list)
        for row in rows:
            assert "_id" not in row
        match = [r for r in rows if r.get("id") == data["id"]]
        assert len(match) == 1, "Inserted booking not found in GET /api/bookings"
        assert match[0]["notes"] == payload["notes"]

    def test_create_booking_missing_name(self, session):
        payload = {
            "email": "x@example.com",
            "phone": "+919999900004",
            "preferred_date": "2026-02-15",
            "preferred_time": "07:00 AM",
        }
        r = session.post(f"{API}/bookings", json=payload, timeout=20)
        # Pydantic missing field => 422; explicit empty => 400. Both indicate failure.
        assert r.status_code in (400, 422), f"Expected 400/422, got {r.status_code}: {r.text}"

    def test_create_booking_empty_required(self, session):
        payload = {
            "name": "",
            "email": "x@example.com",
            "phone": "",
            "preferred_date": "",
            "preferred_time": "",
        }
        r = session.post(f"{API}/bookings", json=payload, timeout=20)
        assert r.status_code == 400, f"Expected 400, got {r.status_code}: {r.text}"

    def test_create_booking_missing_date(self, session):
        payload = {
            "name": "TEST_NoDate",
            "email": "x@example.com",
            "phone": "+919999900005",
            "preferred_time": "07:00 AM",
        }
        r = session.post(f"{API}/bookings", json=payload, timeout=20)
        assert r.status_code in (400, 422), f"Expected 400/422, got {r.status_code}: {r.text}"
