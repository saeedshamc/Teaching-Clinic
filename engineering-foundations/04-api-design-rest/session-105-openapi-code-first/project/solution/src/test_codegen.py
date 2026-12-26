import sys, os, json; sys.path.insert(0, os.path.dirname(__file__))
from code_first import app, builder

client = app.test_client()

def test_openapi_endpoint():
    r = client.get("/openapi.json")
    assert r.status_code == 200
    spec = r.get_json()
    assert spec["openapi"] == "3.1.0"
    assert "paths" in spec
    assert "/patients" in spec["paths"]
    assert spec["paths"]["/patients"]["get"]["summary"] == "List patients"

def test_spec_has_schemas():
    spec = builder.build()
    assert "Patient" in spec["components"]["schemas"]

def test_spec_paths():
    spec = builder.build()
    assert "get" in spec["paths"]["/patients"]
    assert "post" in spec["paths"]["/patients"]
    assert "get" in spec["paths"]["/patients/{patientId}"]

def test_docs_endpoint():
    r = client.get("/docs")
    assert r.status_code == 200
    assert b"Clinic API" in r.data

def test_api_still_works():
    r = client.get("/patients")
    assert r.status_code == 200
    assert len(r.get_json()) == 1
