# جلسهٔ ۱۱۱ — Mocking & Contract Testing

## اهداف یادگیری
- چرا mocking لازم است
- Mock HTTP client
- Service layer testing
- Contract definition و verification
- Pact-style consumer-driven contracts
- Mock vs stub vs spy

## پیش‌نیازها
- session-110 (API testing)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — Test Doubles

| Type | Purpose | Example |
|---|---|---|
| **Mock** | verify interactions | `assert_called_with()` |
| **Stub** | return canned responses | `mock.return_value = 42` |
| **Spy** | record calls, call through | wrap real function |
| **Fake** | working implementation | in-memory DB |

## مبحث ۲ — Mock HTTP Client

```python
client = MockHTTPClient()
client.add_response("https://api.payments.com/charges", 200, {"id": "txn_123"})

service = PaymentService(client)
result = service.charge(1000)
# Verify call was made
assert client.call_count("POST", "...") == 1
```

## مبحث ۳ — Contract Testing

```
Consumer (mobile-app)          Provider (payments-api)
       |                              |
       |── defines expectations ──────→|
       |                              |
       |←── verifies implementation ───|
```

**Consumer-Driven Contracts (Pact):**
- Consumer defines what it expects
- Provider verifies it meets expectations
- Both sides test independently

## مبحث ۴ — کد

`src/mocks.py`:

- `MockHTTPClient` — queue responses, track calls
- `PaymentService` — service using external API
- `Contract` — endpoint/method/request/response spec
- `verify_contract()` — check actual vs expected
- `PactContract` — consumer-driven contract builder

`src/test_mocking.py` — ۵ تست.

## مبحث ۵ — Contract vs Integration

| | Contract Test | Integration Test |
|---|---|---|
| Speed | fast | slow |
| Dependencies | mocked | real |
| Purpose | verify interface | verify behavior |
| When | CI every commit | nightly/staging |

## کد
- Mock client + contracts + tests — پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Tests pass but prod fails | mock ≠ real API | contract tests + staging |
| Brittle mocks | over-specified | verify key interactions only |
| Mock drift | API changes unnoticed | contract verification |
| Hidden dependencies | implicit coupling | explicit contract |

## بهترین Practices
- [ ] mock external services
- [ ] contract tests برای integrations
- [ ] verify key interactions
- [ ] don't mock what you don't own (use test env)
- [ ] Pact برای microservices
- [ ] contract tests در CI

## جمع‌بندی

Mocking و contract testing را پیاده کردید.

**جلسهٔ بعدی:** session-112 — Django REST Framework Implementation

## لینک‌های مرتبط
- session-110 — API testing
- session-104 — OpenAPI
- session-112 — DRF
- session-114 — testing در production
