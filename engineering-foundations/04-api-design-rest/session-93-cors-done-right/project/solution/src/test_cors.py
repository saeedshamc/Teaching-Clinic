import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from app import app

client = app.test_client()

def test_cors_allowed_origin():
    r = client.get("/data", headers={"Origin": "http://localhost:3000"})
    assert r.status_code == 200
    assert r.headers["Access-Control-Allow-Origin"] == "http://localhost:3000"
    assert "Origin" in r.headers.get("Vary", "")

def test_cors_disallowed_origin():
    r = client.get("/data", headers={"Origin": "https://evil.com"})
    assert r.status_code == 200
    # evil.com not in allowed → no ACAO header
    assert "Access-Control-Allow-Origin" not in r.headers

def test_cors_no_origin():
    r = client.get("/data")
    assert r.status_code == 200
    # no Origin header → no ACAO
    assert "Access-Control-Allow-Origin" not in r.headers

def test_preflight():
    r = client.options("/data", headers={
        "Origin": "http://localhost:3000",
        "Access-Control-Request-Method": "POST",
        "Access-Control-Request-Headers": "Content-Type, Authorization",
    })
    assert r.status_code == 200
    assert "POST" in r.headers["Access-Control-Allow-Methods"]
    assert "Authorization" in r.headers["Access-Control-Allow-Headers"]

def test_cors_headers_present():
    r = client.get("/data", headers={"Origin": "https://app.example.com"})
    assert "Access-Control-Allow-Methods" in r.headers
    assert "Access-Control-Max-Age" in r.headers
