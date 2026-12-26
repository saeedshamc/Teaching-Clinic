import sys, os, json; sys.path.insert(0, os.path.dirname(__file__))
from mocks import *

def test_mock_http_client():
    client = MockHTTPClient()
    client.add_response("https://api.test.com/data", 200, {"result": "ok"})
    status, body, _ = client.get("https://api.test.com/data")
    assert status == 200 and body["result"] == "ok"
    # Second call → 404 (response consumed)
    status2, _, _ = client.get("https://api.test.com/data")
    assert status2 == 404

def test_payment_service_mock():
    client = MockHTTPClient()
    client.add_response("https://api.payments.com/charges", 200, {"id": "txn_123"})
    service = PaymentService(client)
    result = service.charge(1000)
    assert result["success"] and result["transaction_id"] == "txn_123"
    assert client.call_count("POST", "https://api.payments.com/charges") == 1

def test_payment_service_failure():
    client = MockHTTPClient()
    client.add_response("https://api.payments.com/charges", 402, {"error": "card declined"})
    service = PaymentService(client)
    result = service.charge(1000)
    assert not result["success"] and "declined" in result["error"]

def test_contract_verification():
    contract = Contract("mobile-app", "payments-api", {
        "/charges": {"POST": {"response": {"status": 200, "fields": ["id", "amount"]}}},
    })
    # Matching response
    actual = {"POST:/charges": {"status": 200, "body": {"id": "t1", "amount": 100}}}
    errors = verify_contract(contract, actual)
    assert errors == []
    # Missing field
    actual_bad = {"POST:/charges": {"status": 200, "body": {"id": "t1"}}}
    errors = verify_contract(contract, actual_bad)
    assert any("amount" in e for e in errors)

def test_pact_contract():
    pact = PactContract("mobile-app", "payments-api")
    pact.given("user has valid card")
    pact.upon_receiving("a charge request")
    pact.with_request("POST", "/charges", {"amount": 100})
    pact.will_respond_with(200, {"id": "txn_1", "status": "succeeded"})
    d = pact.to_dict()
    assert d["consumer"] == "mobile-app"
    assert len(d["interactions"]) == 1
    assert d["interactions"][0]["response"]["status"] == 200
