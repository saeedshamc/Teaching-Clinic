"""Unit tests for API endpoints."""
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from api import app, patients

@pytest.fixture
def client():
    app.config["TESTING"] = True
    with app.test_client() as c:
        yield c

@pytest.fixture(autouse=True)
def reset_data():
    patients.clear()
    patients.update({1: {"id": 1, "name": "Ali", "age": 30}})

def test_list_patients(client):
    r = client.get("/patients")
    assert r.status_code == 200
    assert len(r.get_json()) == 1

def test_get_patient(client):
    r = client.get("/patients/1")
    assert r.status_code == 200
    assert r.get_json()["name"] == "Ali"

def test_get_patient_not_found(client):
    r = client.get("/patients/999")
    assert r.status_code == 404

def test_create_patient(client):
    r = client.post("/patients", json={"name": "Sara", "age": 28})
    assert r.status_code == 201
    assert r.get_json()["name"] == "Sara"

def test_create_patient_validation(client):
    r = client.post("/patients", json={"age": 30})  # missing name
    assert r.status_code == 422

def test_delete_patient(client):
    r = client.delete("/patients/1")
    assert r.status_code == 204
    assert client.get("/patients/1").status_code == 404
