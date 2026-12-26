# پروژه: Schema Designer

## spec
یک schema designer بسازید:
- `Schema` با fields, types, constraints
- `validate(doc)` → errors
- `migrate(doc, from_v, to_v)` → transformed doc
- `recommend_pattern(data)` → embed/reference/bucket
- `export_json_schema()` → JSON Schema output
- test برای validation و migration.
