# پروژه: Secure Upload Service

## spec
یک upload service بسازید:
- `UploadService` با validation pipeline
- `ValidationStep` interface — size, type, malware, content
- `StorageBackend` — local, S3, GCS
- `UploadSession` برای chunked/resumable
- `PresignedURL` generator
- test برای security edge cases.
