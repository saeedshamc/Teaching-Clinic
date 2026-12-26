"""Code-first OpenAPI generation from Flask routes."""
import inspect, re
from flask import Flask, jsonify, request

app = Flask(__name__)

# ---------- Code-first spec generation ----------

class OpenAPIBuilder:
    """Build OpenAPI spec from decorated Flask routes."""

    def __init__(self, title="API", version="1.0.0"):
        self.title = title
        self.version = version
        self.paths = {}
        self.schemas = {}

    def add_path(self, path, method, summary="", params=None,
                 request_schema=None, response_schema=None, status=200):
        """Register an endpoint."""
        if path not in self.paths:
            self.paths[path] = {}
        op = {"summary": summary, "responses": {}}
        if params:
            op["parameters"] = params
        if request_schema:
            op["requestBody"] = {
                "content": {"application/json": {"schema": request_schema}}
            }
        resp = {"description": "Success"}
        if response_schema:
            resp["content"] = {"application/json": {"schema": response_schema}}
        op["responses"][str(status)] = resp
        self.paths[path][method.lower()] = op

    def add_schema(self, name, schema):
        self.schemas[name] = schema

    def build(self):
        """Generate complete OpenAPI spec."""
        spec = {
            "openapi": "3.1.0",
            "info": {"title": self.title, "version": self.version},
            "paths": self.paths,
        }
        if self.schemas:
            spec["components"] = {"schemas": self.schemas}
        return spec

# ---------- Decorator for auto-registration ----------

def openapi_route(builder, path, methods, summary="", params=None,
                  request_schema=None, response_schema=None, status=200):
    """Decorator that registers route in OpenAPI builder."""
    def decorator(f):
        for method in methods:
            builder.add_path(path, method, summary, params,
                           request_schema, response_schema, status)
        return f
    return decorator

# ---------- Example API ----------

builder = OpenAPIBuilder("Clinic API", "1.0.0")

builder.add_schema("Patient", {
    "type": "object",
    "properties": {
        "id": {"type": "integer"},
        "name": {"type": "string"},
        "age": {"type": "integer"},
    }
})

@app.route("/patients", methods=["GET"])
@openapi_route(builder, "/patients", ["GET"], "List patients",
               params=[{"name": "page", "in": "query", "schema": {"type": "integer"}}],
               response_schema={"type": "array", "items": {"$ref": "#/components/schemas/Patient"}})
def list_patients():
    return jsonify([{"id": 1, "name": "Ali", "age": 30}])

@app.route("/patients", methods=["POST"])
@openapi_route(builder, "/patients", ["POST"], "Create patient",
               request_schema={"type": "object", "properties": {"name": {"type": "string"}}},
               response_schema={"$ref": "#/components/schemas/Patient"}, status=201)
def create_patient():
    return jsonify({"id": 2, "name": request.json.get("name")}), 201

@app.route("/patients/<int:pid>", methods=["GET"])
@openapi_route(builder, "/patients/{patientId}", ["GET"], "Get patient",
               params=[{"name": "patientId", "in": "path", "required": True, "schema": {"type": "integer"}}],
               response_schema={"$ref": "#/components/schemas/Patient"})
def get_patient(pid):
    return jsonify({"id": pid, "name": "Ali", "age": 30})

# ---------- Spec endpoint ----------

@app.route("/openapi.json")
def openapi_spec():
    return jsonify(builder.build())

@app.route("/docs")
def swagger_ui():
    """Serve Swagger UI (simplified HTML)."""
    return """<!DOCTYPE html>
<html><head><title>API Docs</title></head>
<body>
<h1>Clinic API</h1>
<p>OpenAPI spec: <a href="/openapi.json">/openapi.json</a></p>
<h2>Endpoints</h2>
<ul>
<li>GET /patients — list</li>
<li>POST /patients — create</li>
<li>GET /patients/{id} — get</li>
</ul>
</body></html>"""
