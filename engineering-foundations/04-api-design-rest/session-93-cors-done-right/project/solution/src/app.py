from flask import Flask, request, jsonify, make_response

app = Flask(__name__)

# Allowed origins — NEVER use * with credentials
ALLOWED_ORIGINS = {
    "http://localhost:3000",
    "https://app.example.com",
}

def add_cors_headers(resp, origin=None):
    """Add proper CORS headers."""
    origin = origin or request.headers.get("Origin")
    if origin and origin in ALLOWED_ORIGINS:
        resp.headers["Access-Control-Allow-Origin"] = origin
        resp.headers["Vary"] = "Origin"
    # Always these for API
    resp.headers["Access-Control-Allow-Methods"] = "GET, POST, PUT, PATCH, DELETE, OPTIONS"
    resp.headers["Access-Control-Allow-Headers"] = "Content-Type, Authorization, X-Request-Id"
    resp.headers["Access-Control-Max-Age"] = "86400"
    return resp

@app.after_request
def after_request(resp):
    return add_cors_headers(resp)

@app.route("/data")
def data():
    return jsonify({"secret": "data"})

@app.route("/public")
def public():
    """Public endpoint — no auth needed but CORS still applies."""
    return jsonify({"public": True})
