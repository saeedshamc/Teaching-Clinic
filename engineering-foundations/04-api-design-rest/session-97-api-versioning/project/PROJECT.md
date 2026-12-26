# پروژه: API Changelog Generator

## spec
یک changelog generator بسازید:
- `VersionRegistry` با versions
- `generate_changelog(from_v, to_v)` → markdown
- `breaking_changes_summary()` → grouped by category
- `deprecation_timeline()` → sorted by sunset date
- `export_openapi_diff(v1, v2)` → diff spec
- test برای migration paths.
