"""Input validation for REST APIs: schema-based validation."""
import re
from typing import Any
from dataclasses import dataclass

@dataclass
class ValidationError:
    field: str
    message: str
    value: Any = None

class Validator:
    """Schema-based input validator."""

    def __init__(self):
        self.errors: list[ValidationError] = []

    def required(self, data: dict, field: str) -> bool:
        if field not in data or data[field] is None or data[field] == "":
            self.errors.append(ValidationError(field, "Field is required"))
            return False
        return True

    def string(self, data: dict, field: str, min_len: int = 0, max_len: int = 1000,
               pattern: str = None) -> str | None:
        if not self.required(data, field): return None
        val = data[field]
        if not isinstance(val, str):
            self.errors.append(ValidationError(field, "Must be a string", val))
            return None
        if len(val) < min_len:
            self.errors.append(ValidationError(field, f"Min length {min_len}", val))
        if len(val) > max_len:
            self.errors.append(ValidationError(field, f"Max length {max_len}", val))
        if pattern and not re.match(pattern, val):
            self.errors.append(ValidationError(field, "Invalid format", val))
        return val

    def integer(self, data: dict, field: str, min_val: int = None, max_val: int = None) -> int | None:
        if not self.required(data, field): return None
        val = data[field]
        if not isinstance(val, int) or isinstance(val, bool):
            self.errors.append(ValidationError(field, "Must be an integer", val))
            return None
        if min_val is not None and val < min_val:
            self.errors.append(ValidationError(field, f"Min value {min_val}", val))
        if max_val is not None and val > max_val:
            self.errors.append(ValidationError(field, f"Max value {max_val}", val))
        return val

    def email(self, data: dict, field: str) -> str | None:
        val = self.string(data, field, max_len=254)
        if val and not re.match(r'^[^@]+@[^@]+\.[^@]+$', val):
            self.errors.append(ValidationError(field, "Invalid email format", val))
        return val

    def enum(self, data: dict, field: str, allowed: list) -> Any | None:
        if not self.required(data, field): return None
        val = data[field]
        if val not in allowed:
            self.errors.append(ValidationError(field, f"Must be one of {allowed}", val))
            return None
        return val

    def boolean(self, data: dict, field: str) -> bool | None:
        if not self.required(data, field): return None
        val = data[field]
        if not isinstance(val, bool):
            self.errors.append(ValidationError(field, "Must be a boolean", val))
            return None
        return val

    def array(self, data: dict, field: str, item_validator=None, min_items: int = 0,
              max_items: int = 100) -> list | None:
        if not self.required(data, field): return None
        val = data[field]
        if not isinstance(val, list):
            self.errors.append(ValidationError(field, "Must be an array", val))
            return None
        if len(val) < min_items:
            self.errors.append(ValidationError(field, f"Min {min_items} items"))
        if len(val) > max_items:
            self.errors.append(ValidationError(field, f"Max {max_items} items"))
        if item_validator:
            for i, item in enumerate(val):
                sub = Validator()
                item_validator(sub, item, f"{field}[{i}]")
                self.errors.extend(sub.errors)
        return val

    def nested(self, data: dict, field: str, validator_fn) -> dict | None:
        """Validate nested object."""
        if not self.required(data, field): return None
        val = data[field]
        if not isinstance(val, dict):
            self.errors.append(ValidationError(field, "Must be an object", val))
            return None
        sub = Validator()
        result = validator_fn(sub, val)
        self.errors.extend(sub.errors)
        return result

    def is_valid(self) -> bool:
        return len(self.errors) == 0

    def error_response(self) -> dict:
        """RFC 9457 format."""
        return {
            "type": "https://api.example.com/problems/validation",
            "title": "Validation Failed",
            "status": 422,
            "errors": [{"field": e.field, "message": e.message} for e in self.errors]
        }

# ---------- Schema-based validation ----------

def validate_schema(data: dict, schema: dict) -> list[ValidationError]:
    """Validate data against JSON-schema-like definition."""
    errors = []
    for field, rules in schema.items():
        required = rules.get("required", False)
        if required and field not in data:
            errors.append(ValidationError(field, "Field is required"))
            continue
        if field not in data: continue

        val = data[field]
        ftype = rules.get("type")

        if ftype == "string":
            if not isinstance(val, str):
                errors.append(ValidationError(field, "Must be string"))
            elif "minLength" in rules and len(val) < rules["minLength"]:
                errors.append(ValidationError(field, f"Min length {rules['minLength']}"))
            elif "maxLength" in rules and len(val) > rules["maxLength"]:
                errors.append(ValidationError(field, f"Max length {rules['maxLength']}"))
            elif "pattern" in rules and not re.match(rules["pattern"], val):
                errors.append(ValidationError(field, "Invalid format"))

        elif ftype == "integer":
            if not isinstance(val, int) or isinstance(val, bool):
                errors.append(ValidationError(field, "Must be integer"))
            elif "minimum" in rules and val < rules["minimum"]:
                errors.append(ValidationError(field, f"Min {rules['minimum']}"))
            elif "maximum" in rules and val > rules["maximum"]:
                errors.append(ValidationError(field, f"Max {rules['maximum']}"))

        elif ftype == "boolean":
            if not isinstance(val, bool):
                errors.append(ValidationError(field, "Must be boolean"))

        elif ftype == "array":
            if not isinstance(val, list):
                errors.append(ValidationError(field, "Must be array"))
            elif "items" in rules:
                for i, item in enumerate(val):
                    sub_errors = validate_schema(item, {"_item": rules["items"]})
                    for e in sub_errors:
                        errors.append(ValidationError(f"{field}[{i}].{e.field}", e.message))

        elif ftype == "object":
            if not isinstance(val, dict):
                errors.append(ValidationError(field, "Must be object"))
            elif "properties" in rules:
                sub_errors = validate_schema(val, rules["properties"])
                for e in sub_errors:
                    errors.append(ValidationError(f"{field}.{e.field}", e.message))

        if "enum" in rules and val not in rules["enum"]:
            errors.append(ValidationError(field, f"Must be one of {rules['enum']}"))

    return errors
