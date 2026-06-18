import pytest
from fastapi.testclient import TestClient
from main import app

client = TestClient(app)


def test_health_check():
    """Test that health endpoint returns ok status."""
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


def test_api_root():
    """Test that API root returns OpenAPI docs."""
    response = client.get("/")
    assert response.status_code == 200
    assert "swagger" in response.text.lower() or "openapi" in response.text.lower()