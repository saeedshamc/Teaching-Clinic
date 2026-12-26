from flask import Flask, request, jsonify

app = Flask(__name__)

# In-memory store for demo
ITEMS = {1: {"id": 1, "name": "widget", "price": 9.99},
         2: {"id": 2, "name": "gadget", "price": 19.99}}
_next_id = 3

@app.route("/items", methods=["GET"])
def list_items():
    """GET /items — list all items. Safe + idempotent."""
    return jsonify(list(ITEMS.values()))

@app.route("/items/<int:item_id>", methods=["GET"])
def get_item(item_id):
    """GET /items/<id> — single item."""
    item = ITEMS.get(item_id)
    if not item:
        return jsonify({"error": "not found"}), 404
    return jsonify(item)

@app.route("/items", methods=["POST"])
def create_item():
    """POST /items — create new item."""
    global _next_id
    data = request.get_json(silent=True) or {}
    if not data.get("name"):
        return jsonify({"error": "name is required"}), 400
    item = {"id": _next_id, "name": data["name"], "price": data.get("price", 0)}
    ITEMS[_next_id] = item
    _next_id += 1
    return jsonify(item), 201

@app.route("/items/<int:item_id>", methods=["PUT"])
def replace_item(item_id):
    """PUT /items/<id> — full replace."""
    if item_id not in ITEMS:
        return jsonify({"error": "not found"}), 404
    data = request.get_json(silent=True) or {}
    if not data.get("name"):
        return jsonify({"error": "name is required"}), 400
    ITEMS[item_id] = {"id": item_id, "name": data["name"], "price": data.get("price", 0)}
    return jsonify(ITEMS[item_id])

@app.route("/items/<int:item_id>", methods=["PATCH"])
def patch_item(item_id):
    """PATCH /items/<id> — partial update."""
    if item_id not in ITEMS:
        return jsonify({"error": "not found"}), 404
    data = request.get_json(silent=True) or {}
    ITEMS[item_id].update(data)
    return jsonify(ITEMS[item_id])

@app.route("/items/<int:item_id>", methods=["DELETE"])
def delete_item(item_id):
    """DELETE /items/<id> — remove item."""
    if item_id not in ITEMS:
        return jsonify({"error": "not found"}), 404
    del ITEMS[item_id]
    return "", 204

@app.route("/echo", methods=["GET", "POST", "PUT", "PATCH", "DELETE", "HEAD", "OPTIONS"])
def echo():
    """Echo endpoint — returns request details."""
    return jsonify({
        "method": request.method,
        "path": request.path,
        "headers": dict(request.headers),
        "args": request.args.to_dict(),
        "json": request.get_json(silent=True),
        "content_type": request.content_type,
    })
