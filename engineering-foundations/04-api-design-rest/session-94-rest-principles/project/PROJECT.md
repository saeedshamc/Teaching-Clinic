# پروژه: Resource Mapper

## spec
یک resource mapper بسازید:
- `Resource` class با name, fields, methods, subresources
- `API` class با resources dict
- `to_url(resource, **kwargs)` → URL
- `parse(url)` → dict با resource, id, params
- `validate_method(resource, method)` → bool
- برای clinic domain کامل کنید + تست.
