import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from resources import *

def test_collections():
    assert is_valid_collection("patients")
    assert is_valid_collection("appointments")
    assert not is_valid_collection("createPatient")  # verbs not allowed

def test_url_generation():
    assert url_for("patients") == "/api/v1/patients"
    assert url_for("patients", id=42) == "/api/v1/patients/42"
    assert url_for("patients", id=42, sub="appointments") == "/api/v1/patients/42/appointments"
    assert url_for("patients", id=42, sub="appointments", sub_id=7) == "/api/v1/patients/42/appointments/7"

def test_url_analysis():
    assert analyze_url("/api/v1/patients") == ("patients", None, None, None)
    assert analyze_url("/api/v1/patients/42") == ("patients", "42", None, None)
    assert analyze_url("/api/v1/patients/42/appointments/7") == ("patients", "42", "appointments", "7")
    assert analyze_url("patients/42") == ("patients", "42", None, None)

def test_fields():
    assert validate_field("patients", "name")
    assert validate_field("patients", "email")
    assert not validate_field("patients", "password")  # sensitive field
    assert validate_field("visits", "diagnosis")

def test_subresources():
    assert "appointments" in subresources_of("patients")
    assert "visits" in subresources_of("appointments")
    assert subresources_of("visits") == []

def test_methods():
    assert "GET" in collection_methods("patients")
    assert "POST" in collection_methods("patients")
    assert "DELETE" not in collection_methods("patients")
    assert "DELETE" in item_methods("patients")
