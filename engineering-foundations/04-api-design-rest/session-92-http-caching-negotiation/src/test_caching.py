import sys, os, json, hashlib, time; sys.path.insert(0, os.path.dirname(__file__))
from app import app, DATA

client = app.test_client()

def test_etag_first_request():
    r = client.get("/cached")
    assert r.status_code == 200
    assert "ETag" in r.headers
    assert "max-age=60" in r.headers["Cache-Control"]

def test_etag_304():
    r1 = client.get("/cached")
    etag = r1.headers["ETag"]
    r2 = client.get("/cached", headers={"If-None-Match": etag})
    assert r2.status_code == 304
    assert r2.data == b""

def test_no_cache():
    r = client.get("/no-cache")
    assert r.status_code == 200
    assert "no-store" in r.headers["Cache-Control"]

def test_content_negotiation_json():
    r = client.get("/negotiated", headers={"Accept": "application/json"})
    assert r.status_code == 200
    assert r.content_type.startswith("application/json")

def test_content_negotiation_xml():
    r = client.get("/negotiated", headers={"Accept": "application/xml"})
    assert r.status_code == 200
    assert "xml" in r.content_type
    assert b"<message>" in r.data

def test_last_modified():
    r = client.get("/last-modified")
    assert r.status_code == 200
    assert "Last-Modified" in r.headers
    lm = r.headers["Last-Modified"]
    r2 = client.get("/last-modified", headers={"If-Modified-Since": lm})
    assert r2.status_code == 304
