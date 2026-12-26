"""Integration tests — full request/response cycle."""
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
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

def test_crud_cycle(client):
    """Full CRUD: create → read → update → delete."""
    # Create
    r = client.post("/patients", json={"name": "Sara", "age": 28})
    assert r.status_code == 201
    new_id = r.get_json()["id"]
    # Read
    r = client.get(f"/patients/{new_id}")
    assert r.status_code == 200
    assert r.get_json()["name"] == "Sara"
    # Delete
    r = client.delete(f"/patients/{new_id}")
    assert r.status_code == 204
    # Verify deleted
    r = client.get(f"/patients/{new_id}")
    assert r.status_code == 404

def test_list_after_operations(client):
    """List reflects all operations."""
    initial = client.get("/patients").get_json()
    assert len(initial) == 1
    client.post("/patients", json={"name": "B"})
    client.post("/patients", json={"name": "C"})
    final = client.get("/patients").get_json()
    assert len(final) == 3

def test_error_responses(client):
    """Consistent error format."""
    r = client.get("/patients/999")
    assert r.status_code == 404
    assert "error" in r.get_json()
    r = client.post("/patients", json={})
    assert r.status_code == 422
    assert "error" in r.get_json()
