# پروژه: Bulk API Gateway

## spec
یک bulk API gateway بسازید:
- `BulkRequest` با items, atomic flag, dry_run
- `BulkResponse` با per-item results
- `validate_batch()` → pre-validation
- `process_async()` → job queue
- `retry_failed()` → retry only failed items
- test برای partial/atomic/dry-run.
