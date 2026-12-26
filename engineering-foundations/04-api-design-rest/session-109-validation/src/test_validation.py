import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from validation import *

def test_valid_patient():
    v = Validator()
    data = {"name": "Ali", "age": 30, "email": "ali@test.com", "status": "active"}
    name = v.string(data, "name", min_len=1, max_len=100)
    age = v.integer(data, "age", min_val=0, max_val=150)
    email = v.email(data, "email")
    status = v.enum(data, "status", ["active", "inactive"])
    assert v.is_valid()
    assert name == "Ali" and age == 30

def test_missing_required():
    v = Validator()
    v.string({}, "name")
    assert not v.is_valid()
    assert v.errors[0].field == "name"

def test_string_validation():
    v = Validator()
    v.string({"name": ""}, "name", min_len=3)
    assert not v.is_valid()
    v2 = Validator()
    v2.string({"name": "a" * 200}, "name", max_len=100)
    assert not v2.is_valid()

def test_integer_validation():
    v = Validator()
    v.integer({"age": "thirty"}, "age")
    assert not v.is_valid()
    v.integer({"age": -5}, "age", min_val=0)
    assert not v.is_valid()
    v.integer({"age": True}, "age")
    assert not v.is_valid()

def test_schema_validation():
    schema = {
        "name": {"type": "string", "required": True, "minLength": 1, "maxLength": 100},
        "age": {"type": "integer", "minimum": 0, "maximum": 150},
        "email": {"type": "string", "pattern": r"^[^@]+@[^@]+\.[^@]+$"},
        "status": {"type": "string", "enum": ["active", "inactive"]},
        "tags": {"type": "array", "items": {"type": "string"}},
    }
    errors = validate_schema({"name": "Ali", "age": 30, "status": "active"}, schema)
    assert errors == []
    errors = validate_schema({"name": "", "age": 200, "status": "bad"}, schema)
    assert len(errors) >= 3

def test_nested_validation():
    schema = {
        "address": {
            "type": "object",
            "properties": {
                "city": {"type": "string", "required": True},
                "zip": {"type": "string", "pattern": r"^\d{5}$"},
            }
        }
    }
    errors = validate_schema({"address": {"city": "Tehran", "zip": "12345"}}, schema)
    assert errors == []
    errors = validate_schema({"address": {"zip": "abc"}}, schema)
    assert len(errors) >= 1
