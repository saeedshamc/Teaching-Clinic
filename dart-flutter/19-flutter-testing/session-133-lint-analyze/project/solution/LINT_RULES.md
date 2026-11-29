# Lint Rules Reference

## Style Rules
```yaml
prefer_single_quotes: true
always_declare_return_types: true
prefer_final_fields: true
prefer_final_locals: true
sort_child_properties_last: true
use_key_in_widget_constructors: true
```

## Correctness Rules
```yaml
avoid_print: true
avoid_empty_else: true
avoid_unnecessary_containers: true
prefer_const_constructors: true
prefer_const_literals_to_create_immutables: true
```

## Performance Rules
```yaml
prefer_const_constructors: true
prefer_const_declarations: true
avoid_unnecessary_containers: true
```

## Readability Rules
```yaml
directives_ordering: true
always_use_package_imports: true
prefer_relative_imports: false
```

## Common Issues & Fixes
| Issue | Fix |
|---|---|
| `print` | `debugPrint` |
| Missing `const` | Add `const` |
| `dynamic` | Use specific type |
| Unused import | Remove import |
| `prefer_single_quotes` | `'single'` instead of `"double"` |
