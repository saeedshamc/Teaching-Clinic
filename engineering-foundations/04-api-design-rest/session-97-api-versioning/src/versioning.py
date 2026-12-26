"""API versioning deep dive: strategies, migration, deprecation."""
import re
from dataclasses import dataclass, field

# ---------- Version Registry ----------

@dataclass
class APIVersion:
    version: str
    released: str
    deprecated: bool = False
    sunset: str | None = None
    breaking_changes: list = field(default_factory=list)
    features: dict = field(default_factory=dict)

class VersionRegistry:
    """Track API versions, features, and deprecations."""

    def __init__(self):
        self.versions: dict[str, APIVersion] = {}

    def register(self, v: APIVersion):
        self.versions[v.version] = v

    def get(self, version):
        return self.versions.get(version)

    def latest(self):
        return max(self.versions, key=lambda v: int(re.sub(r'\D','',v) or 0))

    def is_deprecated(self, version):
        v = self.get(version)
        return v.deprecated if v else False

    def sunset_date(self, version):
        v = self.get(version)
        return v.sunset if v else None

    def supported(self):
        return [v for v, info in self.versions.items() if not info.deprecated]

    def migration_path(self, from_v, to_v):
        """List breaking changes between two versions."""
        changes = []
        for v in sorted(self.versions, key=lambda x: int(re.sub(r'\D','',x) or 0)):
            vi = int(re.sub(r'\D','',v) or 0)
            lo = int(re.sub(r'\D','',from_v) or 0)
            hi = int(re.sub(r'\D','',to_v) or 0)
            if lo < vi <= hi:
                changes.extend(self.versions[v].breaking_changes)
        return changes

# ---------- Content Negotiation for Version ----------

def negotiate_version(accept_header, path, supported):
    """Version negotiation: media type > path > default."""
    # 1. Media type: application/vnd.clinic.v2+json
    m = re.search(r'vnd\.[\w.]+\.v(\d+)\+', accept_header or '')
    if m:
        v = f"v{m.group(1)}"
        if v in supported: return v
    # 2. Path: /api/v2/...
    m = re.search(r'/v(\d+)/', path or '')
    if m:
        v = f"v{m.group(1)}"
        if v in supported: return v
    # 3. Default to latest
    return max(supported, key=lambda v: int(re.sub(r'\D','',v) or 0))

# ---------- Deprecation Headers ----------

def deprecation_headers(version_info):
    """Generate Deprecation/Sunset/Link headers."""
    headers = {}
    if version_info.deprecated:
        headers["Deprecation"] = "true"
        if version_info.sunset:
            headers["Sunset"] = version_info.sunset
        headers["Link"] = f'<https://api.example.com/docs/migration>; rel="deprecation"'
    return headers
