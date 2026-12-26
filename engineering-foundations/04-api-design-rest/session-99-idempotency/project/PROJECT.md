# پروژه: Retry Client

## spec
یک HTTP client با retry بسازید:
- `RetryConfig` — max_retries, backoff, retryable_status
- `execute(request_fn)` → response یا exception
- `respect_retry_after()` → parse header
- `idempotency_key()` → UUID generator
- `circuit_breaker()` → open/close/half-open
- test برای retry scenarios.
