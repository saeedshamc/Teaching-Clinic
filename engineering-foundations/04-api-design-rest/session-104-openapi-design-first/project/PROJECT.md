# پروژه: API Contract Designer

## spec
یک contract designer بسازید:
- `OpenAPISpec` class با paths, components
- `add_path()`, `add_schema()`, `add_response()`
- `validate()` → errors + warnings
- `generate_client()` → TypeScript/Python client stubs
- `diff_specs(v1, v2)` → breaking changes
- test برای spec generation و validation.
