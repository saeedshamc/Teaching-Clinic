# تمرین‌ها — جلسهٔ ۱۱۰

## آسان
1. `test_api_unit.py` را برای PATCH endpoint هم اضافه کنید.
2. `test_api_contract.py` را برای response time check هم extend کنید — < 100ms.

## متوسط
3. `pytest.mark.parametrize` را برای multiple patient IDs تست کنید.
4. `test_api_integration.py` را برای concurrent requests تست کنید — threading.

## سخت
5. `schemathesis` را نصب و OpenAPI spec از آن تست بگیرید.
6. `pact` consumer-driven contract test پیاده کنید — provider verification.
