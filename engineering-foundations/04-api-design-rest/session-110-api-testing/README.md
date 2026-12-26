# جلسهٔ ۱۱۰ — API Testing

## اهداف یادگیری
- Unit vs Integration vs Contract tests
- Flask test client
- Test fixtures و setup/teardown
- Contract testing با OpenAPI
- Error response testing
- CRUD cycle testing

## پیش‌نیازها
- session-104 (OpenAPI)، 105 (code-first)، 109 (validation)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — Testing Pyramid برای APIs

```
        /\
       /  \    Contract tests ()
      /____\   Integration tests ()
     /      \  Unit tests ()
    /________\
```

| Level | What | Tools |
|---|---|---|
| Unit | individual functions | pytest, Jest |
| Integration | full request/response | test client, supertest |
| Contract | spec compliance | schemathesis, pact |
| E2E | real environment | Postman, k6 |

## مبحث ۲ — Flask Test Client

```python
client = app.test_client()
r = client.get("/patients")
r = client.post("/patients", json={"name": "Ali"})
r = client.delete("/patients/1")
```

## مبحث ۳ — کد

`src/api.py` — simple patients API

`src/test_api_unit.py` — ۶ unit tests: individual endpoints

`src/test_api_integration.py` — ۳ integration tests: CRUD cycle, list consistency, error format

`src/test_api_contract.py` — ۳ contract tests: spec existence, schema match, status codes

**Total: ۱۲ tests — همه پاس**

## مبحث ۴ — Contract Testing

```python
# Verify response matches OpenAPI schema
spec = yaml.safe_load(open("openapi.yaml"))
schema = spec["components"]["schemas"]["Patient"]
# validate response against schema
```

**Tools:**
- `schemathesis` — auto-generate tests from OpenAPI
- `pact` — consumer-driven contracts
- `dredd` — API blueprint testing

## مبحث ۵ — Test Patterns

```python
# Fixture for clean state
@pytest.fixture(autouse=True)
def reset():
    patients.clear()
    patients[1] = {"id": 1, "name": "Ali"}

# Parametrized tests
@pytest.mark.parametrize("method,path,expected", [
    ("GET", "/patients", 200),
    ("GET", "/patients/999", 404),
])
def test_status(client, method, path, expected):
    r = getattr(client, method.lower())(path)
    assert r.status_code == expected
```

## کد
- API + 3 test files + ۱۲ tests — پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Test pollution | shared state | fixtures + reset |
| Flaky tests | timing dependencies | deterministic data |
| Spec drift | code ≠ spec | contract tests in CI |
| Missing edge cases | happy path only | error + boundary tests |

## بهترین Practices
- [ ] fixtures برای clean state
- [ ] test error responses
- [ ] contract tests با OpenAPI
- [ ] parametrized tests برای coverage
- [ ] CI integration
- [ ] test data factories
- [ ] coverage reporting

## جمع‌بندی

API testing را در ۳ levels پیاده کردید.

**جلسهٔ بعدی:** session-111 — Mocking & Contract Testing

## لینک‌های مرتبط
- session-104 — OpenAPI
- session-109 — validation
- session-111 — mocking
- session-114 — testing در production
