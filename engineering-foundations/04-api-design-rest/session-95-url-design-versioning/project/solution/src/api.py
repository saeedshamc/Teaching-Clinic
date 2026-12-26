"""URL design rules and API versioning strategies."""
import re
from urllib.parse import urlparse, parse_qs

# ---------- URL Design Validator ----------

def validate_url(url):
    """Check a URL against REST best practices. Returns list of issues."""
    issues = []
    parsed = urlparse(url)
    path = parsed.path

    # No file extensions
    if re.search(r'\.\w+$', path):
        issues.append("file_extension: use Accept header instead of .json/.xml")

    # No underscores in path segments (use hyphens)
    segments = [s for s in path.split('/') if s]
    for seg in segments:
        if '_' in seg and not seg.isdigit():
            issues.append(f"underscore: use hyphens in '{seg}'")
        if re.search(r'[A-Z]', seg):
            issues.append(f"camelCase: use kebab-case in '{seg}'")

    # Trailing slash consistency
    if path.endswith('/') and len(path) > 1:
        issues.append("trailing_slash: avoid trailing slashes")

    # No verbs in URL
    verbs = {'get', 'create', 'update', 'delete', 'fetch', 'add', 'remove', 'list', 'new', 'edit'}
    for seg in segments:
        if seg.isdigit(): continue
        low = seg.lower()
        # verb used as a standalone segment or as prefix: getPatients, get-patients
        if any(low == v or low.startswith(v + '-') or re.match(rf'^{v}[A-Z]', seg) for v in verbs):
            issues.append(f"verb_in_url: '{seg}' looks like an action, not a resource")

    # Plural collections (heuristic: last segment before id should be plural-ish)
    return issues

# ---------- Versioning ----------

class VersionedAPI:
    """API with URI-path versioning: /api/v1/... /api/v2/..."""

    def __init__(self):
        self.versions = {
            "v1": {"patients": ["GET", "POST"], "patients_item": ["GET", "PUT", "DELETE"]},
            "v2": {"patients": ["GET", "POST"], "patients_item": ["GET", "PATCH", "DELETE"]},
        }

    def route(self, version, resource, method, item=False):
        """Route a versioned request. Returns (handler_name, status)."""
        if version not in self.versions:
            return None, 404
        v = self.versions[version]
        key = f"{resource}_item" if item else resource
        if method in v.get(key, []):
            prefix = f"{resource}_item" if item else resource
            return f"{prefix}_{method.lower()}", 200
        return None, 405

    def negotiate_version(self, headers, path):
        """Version negotiation: path > header > default."""
        # 1. Path version: /api/v2/patients
        m = re.match(r'/api/(v\d+)/', path)
        if m: return m.group(1)
        # 2. Accept-Version header
        if 'Accept-Version' in headers:
            return headers['Accept-Version']
        # 3. Custom header
        if 'X-API-Version' in headers:
            return headers['X-API-Version']
        # 4. Default
        return "v1"

def version_compare(v1, v2):
    """Compare version strings: v2 > v10."""
    n1 = int(re.sub(r'\D', '', v1) or 0)
    n2 = int(re.sub(r'\D', '', v2) or 0)
    if n1 < n2: return -1
    if n1 > n2: return 1
    return 0
