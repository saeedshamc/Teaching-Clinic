# پروژه: Version Manager

## spec
یک version manager بسازید:
- `Version` class با number, features, deprecated endpoints
- `API` با versions dict
- `route(version, path, method)` → handler
- `migrate(from_v, to_v)` → list of changes
- `is_deprecated(version)` → bool
- test برای backward compat.
