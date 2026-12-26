import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from app import app

client = app.test_client()

def test_get_items():
    r = client.get("/items")
    assert r.status_code == 200
    assert len(r.get_json()) >= 2

def test_get_item_not_found():
    r = client.get("/items/999")
    assert r.status_code == 404

def test_post_create():
    r = client.post("/items", json={"name": "test", "price": 5.0})
    assert r.status_code == 201
    assert r.get_json()["name"] == "test"

def test_put_replace():
    client.post("/items", json={"name": "orig", "price": 1})
    # find the created id
    items = client.get("/items").get_json()
    new_id = items[-1]["id"]
    r = client.put(f"/items/{new_id}", json={"name": "replaced", "price": 9})
    assert r.status_code == 200
    assert r.get_json()["name"] == "replaced"

def test_patch_partial():
    items = client.get("/items").get_json()
    item_id = items[0]["id"]
    r = client.patch(f"/items/{item_id}", json={"price": 42})
    assert r.status_code == 200
    assert r.get_json()["price"] == 42

def test_delete():
    items = client.get("/items").get_json()
    item_id = items[-1]["id"]
    r = client.delete(f"/items/{item_id}")
    assert r.status_code == 204
    r2 = client.get(f"/items/{item_id}")
    assert r2.status_code == 404

def test_echo():
    r = client.post("/echo?foo=bar", json={"hello": "world"},
                    headers={"X-Custom": "test"})
    assert r.status_code == 200
    data = r.get_json()
    assert data["method"] == "POST"
    assert data["args"]["foo"] == "bar"
    assert data["json"]["hello"] == "world"
    assert data["headers"]["X-Custom"] == "test"

def test_options():
    r = client.options("/items")
    assert r.status_code in (200, 204)
