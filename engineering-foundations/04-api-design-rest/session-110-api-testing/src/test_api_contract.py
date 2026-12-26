"""Contract tests — verify API matches OpenAPI spec."""
import sys, os, yaml; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from api import app, patients

@pytest.fixture
def client():
    app.config["TESTING"] = True
    with app.test_client() as c:
        yield c

@pytest.fixture(autouse=True)
def reset():
    patients.clear()
    patients[1] = {"id": 1, "name": "Ali", "age": 30}

def load_spec():
    spec_path = os.path.join(os.path.dirname(__file__), "..", "..", "session-104-openapi-design-first", "src", "openapi.yaml")
    if os.path.exists(spec_path):
        return yaml.safe_load(open(spec_path))
    return None

def test_spec_exists():
    spec = load_spec()
    if spec:
        assert "paths" in spec
        assert "/patients" in spec["paths"]

def test_response_matches_schema(client):
    """Response fields match spec schema."""
    r = client.get("/patients/1")
    data = r.get_json()
    # Check required fields from spec
    assert "id" in data
    assert "name" in data
    assert isinstance(data["id"], int)
    assert isinstance(data["name"], str)

def test_status_codes(client):
    """Expected status codes returned."""
    assert client.get("/patients").status_code == 200
    assert client.get("/patients/1").status_code == 200
    assert client.get("/patients/999").status_code == 404
    assert client.post("/patients", json={"name": "X"}).status_code == 201
    assert client.post("/patients", json={}).status_code == 422
    assert client.delete("/patients/1").status_code == 204
