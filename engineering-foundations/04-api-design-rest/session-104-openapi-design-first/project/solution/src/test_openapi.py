import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from validate_spec import *
import yaml

def test_valid_spec():
    spec = yaml.safe_load(open(os.path.join(os.path.dirname(__file__), "openapi.yaml")))
    errors = validate_spec(spec)
    assert errors == [], f"Spec errors: {errors}"

def test_missing_required():
    errors = validate_spec({"openapi": "3.1.0"})
    assert any("info" in e for e in errors)
    assert any("paths" in e for e in errors)

def test_bad_version():
    errors = validate_spec({"openapi": "2.0", "info": {"title": "x", "version": "1"}, "paths": {}})
    assert any("version" in e for e in errors)

def test_bad_path():
    errors = validate_spec({
        "openapi": "3.1.0", "info": {"title": "x", "version": "1"},
        "paths": {"patients": {"get": {"responses": {"200": {}}}}}
    })
    assert any("start with /" in e for e in errors)

def test_missing_responses():
    errors = validate_spec({
        "openapi": "3.1.0", "info": {"title": "x", "version": "1"},
        "paths": {"/patients": {"get": {}}}
    })
    assert any("responses" in e for e in errors)

def test_unresolved_ref():
    errors = validate_spec({
        "openapi": "3.1.0", "info": {"title": "x", "version": "1"},
        "paths": {"/x": {"get": {"responses": {"200": {"content": {"application/json": {"schema": {"$ref": "#/components/schemas/Missing"}}}}}}}},
        "components": {"schemas": {}}
    })
    assert any("unresolved" in e for e in errors)
