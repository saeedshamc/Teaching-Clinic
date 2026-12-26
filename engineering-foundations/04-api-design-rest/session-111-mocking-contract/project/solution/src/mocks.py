"""Mocking external services and contract testing."""
import json, time
from unittest.mock import MagicMock, patch
from dataclasses import dataclass

# ---------- Mock HTTP Client ----------

class MockHTTPClient:
    """Mock HTTP client for testing API integrations."""

    def __init__(self):
        self.responses = {}  # url -> [(status, body, headers)]
        self.calls = []  # track calls
        self._call_index = {}

    def add_response(self, url: str, status: int, body: dict, headers: dict = None):
        """Queue a response for URL."""
        if url not in self.responses:
            self.responses[url] = []
        self.responses[url].append((status, body, headers or {}))

    def get(self, url: str, headers: dict = None) -> tuple[int, dict, dict]:
        self.calls.append(("GET", url, headers))
        if url in self.responses and self.responses[url]:
            return self.responses[url].pop(0)
        return 404, {"error": "not found"}, {}

    def post(self, url: str, data: dict, headers: dict = None) -> tuple[int, dict, dict]:
        self.calls.append(("POST", url, data, headers))
        if url in self.responses and self.responses[url]:
            return self.responses[url].pop(0)
        return 404, {"error": "not found"}, {}

    def call_count(self, method: str, url: str) -> int:
        return sum(1 for c in self.calls if c[0] == method and c[1] == url)

# ---------- Service that uses external API ----------

class PaymentService:
    """Service that calls external payment API."""

    def __init__(self, http_client):
        self.client = http_client

    def charge(self, amount: int, currency: str = "USD") -> dict:
        """Charge payment via external API."""
        status, body, _ = self.client.post(
            "https://api.payments.com/charges",
            {"amount": amount, "currency": currency}
        )
        if status == 200:
            return {"success": True, "transaction_id": body.get("id")}
        return {"success": False, "error": body.get("error", "unknown")}

    def refund(self, transaction_id: str) -> dict:
        status, body, _ = self.client.post(
            f"https://api.payments.com/refunds",
            {"transaction_id": transaction_id}
        )
        return {"success": status == 200, "data": body}

# ---------- Contract Definition ----------

@dataclass
class Contract:
    """API contract between consumer and provider."""
    consumer: str
    provider: str
    endpoints: dict  # path -> {method: {request, response}}

def verify_contract(contract: Contract, actual_responses: dict) -> list[str]:
    """Verify actual responses match contract."""
    errors = []
    for path, methods in contract.endpoints.items():
        for method, spec in methods.items():
            key = f"{method}:{path}"
            if key not in actual_responses:
                errors.append(f"Missing endpoint: {key}")
                continue
            resp = actual_responses[key]
            # Check status code
            expected_status = spec.get("response", {}).get("status", 200)
            if resp.get("status") != expected_status:
                errors.append(f"{key}: expected {expected_status}, got {resp.get('status')}")
            # Check response fields
            expected_fields = spec.get("response", {}).get("fields", [])
            body = resp.get("body", {})
            for field in expected_fields:
                if field not in body:
                    errors.append(f"{key}: missing field '{field}'")
    return errors

# ---------- Pact-style Contract ----------

class PactContract:
    """Consumer-driven contract (simplified Pact)."""

    def __init__(self, consumer: str, provider: str):
        self.consumer = consumer
        self.provider = provider
        self.interactions = []

    def given(self, state: str):
        """Set up provider state."""
        self._state = state
        return self

    def upon_receiving(self, description: str):
        """Describe the request."""
        self._description = description
        return self

    def with_request(self, method: str, path: str, body: dict = None, headers: dict = None):
        """Define request."""
        self._request = {"method": method, "path": path, "body": body, "headers": headers}
        return self

    def will_respond_with(self, status: int, body: dict):
        """Define expected response."""
        self.interactions.append({
            "state": getattr(self, "_state", None),
            "description": getattr(self, "_description", ""),
            "request": self._request,
            "response": {"status": status, "body": body},
        })
        return self

    def to_dict(self):
        return {
            "consumer": self.consumer,
            "provider": self.provider,
            "interactions": self.interactions,
        }
