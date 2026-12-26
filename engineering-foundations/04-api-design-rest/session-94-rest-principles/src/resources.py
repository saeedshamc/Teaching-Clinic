"""REST resource modeling — design a resource map for a clinic system."""

# Resource model: nouns, not verbs. Collections vs items, sub-resources.

RESOURCES = {
    # Top-level collections
    "patients": {
        "item_fields": {"name", "age", "email", "phone"},
        "subresources": ["appointments", "visits", "documents"],
        "methods": ["GET", "POST"],
        "item_methods": ["GET", "PUT", "PATCH", "DELETE"],
    },
    "doctors": {
        "item_fields": {"name", "specialty", "license_no"},
        "subresources": ["appointments"],
        "methods": ["GET", "POST"],
        "item_methods": ["GET", "PUT", "PATCH", "DELETE"],
    },
    "appointments": {
        "item_fields": {"patient_id", "doctor_id", "datetime", "status"},
        "subresources": ["visits"],
        "methods": ["GET", "POST"],
        "item_methods": ["GET", "PUT", "PATCH", "DELETE"],
    },
    "visits": {
        "item_fields": {"appointment_id", "diagnosis", "notes", "prescription"},
        "methods": ["GET", "POST"],
        "item_methods": ["GET", "PUT", "PATCH", "DELETE"],
    },
}

# Actions that are NOT CRUD — model as sub-resources or RPC-style sparingly
def is_valid_collection(name):
    return name in RESOURCES

def collection_methods(resource):
    return RESOURCES[resource]["methods"]

def item_methods(resource):
    return RESOURCES[resource].get("item_methods", [])

def subresources_of(resource):
    return RESOURCES[resource].get("subresources", [])

def validate_field(resource, field):
    return field in RESOURCES[resource]["item_fields"]

def url_for(resource, id=None, sub=None, sub_id=None):
    """Generate RESTful URL."""
    parts = [f"/api/v1/{resource}"]
    if id: parts.append(str(id))
    if sub:
        parts.append(sub)
        if sub_id: parts.append(str(sub_id))
    return "/".join(parts)

def analyze_url(path):
    """Parse a URL into (resource, id, subresource, sub_id)."""
    parts = [p for p in path.strip("/").split("/") if p]
    if parts and parts[0] == "api": parts = parts[1:]
    if parts and parts[0].startswith("v"): parts = parts[1:]
    if len(parts) == 0: return None
    resource = parts[0]
    id_ = parts[1] if len(parts) > 1 and parts[1].isdigit() else None
    idx = 2 if id_ else 1
    sub = parts[idx] if len(parts) > idx else None
    sub_id = parts[idx+1] if len(parts) > idx+1 and parts[idx+1].isdigit() else None
    return resource, id_, sub, sub_id
