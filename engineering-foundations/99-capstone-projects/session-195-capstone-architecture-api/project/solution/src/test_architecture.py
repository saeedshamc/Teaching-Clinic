import sys, os, json; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from architecture import *

def test_service():
    svc = Service("API", ServiceType.API, "Django", 8000, "REST API")
    data = svc.to_dict()
    assert data["name"] == "API"
    assert data["type"] == "api"
    assert data["port"] == 8000

def test_architecture_diagram():
    arch = ArchitectureDiagram(name="Test")
    arch.add_service(Service("FE", ServiceType.FRONTEND, "Next.js", 3000))
    arch.add_service(Service("API", ServiceType.API, "Django", 8000))
    arch.add_connection("FE", "API", "HTTP")
    
    mermaid = arch.to_mermaid()
    assert "graph TD" in mermaid
    assert "FE" in mermaid
    assert "API" in mermaid
    assert "HTTP" in mermaid

def test_capstone_architecture():
    arch = CapstoneArchitecture.create_architecture()
    assert arch.name == "Clinic Management System"
    assert len(arch.services) >= 5
    assert len(arch.connections) >= 5

def test_docker_compose():
    compose = CapstoneArchitecture.generate_docker_compose()
    assert "version:" in compose
    assert "frontend:" in compose
    assert "api:" in compose
    assert "postgres:" in compose
    assert "redis:" in compose
    assert "mongodb:" in compose
    assert "nginx:" in compose

def test_api_endpoint():
    endpoint = APIEndpoint(
        method="GET", path="/api/v1/patients",
        description="List patients", auth_required=True
    )
    data = endpoint.to_dict()
    assert data["method"] == "GET"
    assert data["auth_required"] is True

def test_patient_endpoints():
    endpoints = APIDesigner.create_patient_endpoints()
    assert len(endpoints) == 6
    methods = [e.method for e in endpoints]
    assert "GET" in methods
    assert "POST" in methods
    assert "PUT" in methods
    assert "DELETE" in methods

def test_auth_endpoints():
    endpoints = APIDesigner.create_auth_endpoints()
    assert len(endpoints) == 5
    paths = [e.path for e in endpoints]
    assert "/api/v1/auth/login" in paths
    assert "/api/v1/auth/refresh" in paths

def test_openapi_spec():
    spec = APIDesigner.generate_openapi_spec()
    assert spec["openapi"] == "3.0.3"
    assert "paths" in spec
    assert "components" in spec
    assert "Patient" in spec["components"]["schemas"]

def test_postgres_schema():
    schema = DatabaseSchema.create_postgres_schema()
    assert "tables" in schema
    assert "patients" in schema["tables"]
    assert "appointments" in schema["tables"]
    assert "users" in schema["tables"]

def test_mongodb_collections():
    collections = DatabaseSchema.create_mongodb_collections()
    assert "collections" in collections
    assert "audit_logs" in collections["collections"]
    assert "notifications" in collections["collections"]

def test_redis_schema():
    schema = RedisDesign.create_redis_schema()
    assert "keys" in schema
    assert "session:{user_id}" in schema["keys"]
    assert "cache:patient:{id}" in schema["keys"]

def test_nginx_config():
    config = DeploymentConfig.generate_nginx_config()
    assert "upstream" in config
    assert "frontend" in config
    assert "django_api" in config
    assert "node_api" in config
    assert "443 ssl" in config
    assert "Strict-Transport-Security" in config

def test_dockerfile_generation():
    fe_dockerfile = DeploymentConfig.generate_dockerfile("frontend")
    assert "node:20" in fe_dockerfile
    assert "npm" in fe_dockerfile
    
    api_dockerfile = DeploymentConfig.generate_dockerfile("api")
    assert "python:3.11" in api_dockerfile
    assert "gunicorn" in api_dockerfile
