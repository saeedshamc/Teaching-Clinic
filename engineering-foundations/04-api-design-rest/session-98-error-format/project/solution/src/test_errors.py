import sys, os, json; sys.path.insert(0, os.path.dirname(__file__))
from errors import *

def test_problem_detail():
    pd = ProblemDetail(type="t", title="Test", status=400, detail="bad")
    d = pd.to_dict()
    assert d["type"] == "t" and d["status"] == 400
    body, status, headers = pd.to_response()
    assert status == 400
    assert headers["Content-Type"] == "application/problem+json"

def test_api_errors():
    for exc, expected_status in [
        (BadRequest("bad input"), 400),
        (Unauthorized(), 401),
        (Forbidden(), 403),
        (NotFound(), 404),
        (Conflict(), 409),
        (ValidationError([{"field":"name","message":"required"}]), 422),
        (RateLimitError(60), 429),
        (InternalError(), 500),
    ]:
        body, status, _ = handle_error(exc, request_id="req-123")
        assert status == expected_status
        assert body["request_id"] == "req-123"
        assert body["type"].startswith("https://api.example.com/problems/")

def test_validation_errors():
    body, status, _ = handle_error(
        ValidationError([{"field": "email", "message": "invalid format"}]))
    assert status == 422
    assert body["errors"][0]["field"] == "email"

def test_unexpected_error():
    body, status, _ = handle_error(ValueError("secret internals"), "req-1")
    assert status == 500
    assert "secret" not in body["detail"]  # no leak

def test_rate_limit_retry():
    exc = RateLimitError(120)
    assert exc.retry_after == 120
    body, _, _ = handle_error(exc)
    assert "120" in body["detail"]
