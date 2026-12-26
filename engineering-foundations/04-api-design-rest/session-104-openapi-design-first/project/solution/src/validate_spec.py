"""Minimal OpenAPI 3.x spec validator."""
import yaml, re
from urllib.parse import urlparse

REQUIRED_TOP = ["openapi", "info", "paths"]
HTTP_METHODS = {"get", "post", "put", "patch", "delete", "head", "options", "trace"}

def validate_spec(spec: dict) -> list[str]:
    """Validate OpenAPI spec. Returns list of errors."""
    errors = []

    # Top-level required fields
    for field in REQUIRED_TOP:
        if field not in spec:
            errors.append(f"missing required field: {field}")

    # OpenAPI version
    version = spec.get("openapi", "")
    if not re.match(r'^3\.\d+\.\d+$', version):
        errors.append(f"invalid openapi version: {version}")

    # Info
    info = spec.get("info", {})
    if "title" not in info: errors.append("info.title missing")
    if "version" not in info: errors.append("info.version missing")

    # Paths
    paths = spec.get("paths", {})
    if not paths:
        errors.append("no paths defined")

    for path, path_item in paths.items():
        if not path.startswith("/"):
            errors.append(f"path must start with /: {path}")
        if not isinstance(path_item, dict):
            errors.append(f"path item must be object: {path}")
            continue
        for method, operation in path_item.items():
            if method in HTTP_METHODS:
                if not isinstance(operation, dict):
                    errors.append(f"{method} {path}: operation must be object")
                    continue
                # Check responses exist
                if "responses" not in operation:
                    errors.append(f"{method} {path}: missing responses")
                else:
                    for code in operation["responses"]:
                        if not re.match(r'^\d{3}$|^default$', str(code)):
                            errors.append(f"{method} {path}: invalid status code {code}")
            elif method not in ("parameters", "summary", "description", "servers"):
                # Unknown key in path item
                pass  # could be extension x-

    # Components refs check (basic)
    components = spec.get("components", {})
    schemas = components.get("schemas", {})

    def check_refs(obj, path=""):
        if isinstance(obj, dict):
            for k, v in obj.items():
                if k == "$ref" and isinstance(v, str):
                    if v.startswith("#/components/schemas/"):
                        ref_name = v.split("/")[-1]
                        if ref_name not in schemas:
                            errors.append(f"unresolved schema ref: {v} at {path}")
                else:
                    check_refs(v, f"{path}.{k}")
        elif isinstance(obj, list):
            for i, item in enumerate(obj):
                check_refs(item, f"{path}[{i}]")

    check_refs(spec.get("paths", {}))

    return errors

def lint_file(filepath: str) -> list[str]:
    with open(filepath) as f:
        spec = yaml.safe_load(f)
    return validate_spec(spec)
