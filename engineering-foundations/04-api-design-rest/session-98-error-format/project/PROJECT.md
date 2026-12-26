# پروژه: Error Middleware

## spec
یک error middleware بسازید:
- `ErrorHandler` class با registered problem types
- `handle(exc, request)` → ProblemDetail response
- `register_problem_type(uri, docs_url, status)`
- `validation_errors(schema, data)` → field-level errors
- `request_id` generation و propagation
- test برای همهٔ error types.
