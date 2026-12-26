import sys, os, json
sys.path.insert(0, os.path.dirname(__file__))
from ecosystem import *

def test_protocol_recommendation():
    assert recommend_protocol("simple CRUD api") == Protocol.REST
    assert recommend_protocol("real-time chat") == Protocol.WEBSOCKET
    assert recommend_protocol("push notifications") == Protocol.SSE
    assert recommend_protocol("internal microservices") == Protocol.GRPC
    assert recommend_protocol("mobile app with flexible queries") == Protocol.GRAPHQL

def test_graphql_resolve():
    gql = SimpleGraphQL()
    data = {
        "patients": [
            {"id": 1, "name": "Ali", "appointments": [{"doctor": "Dr. Smith"}]},
            {"id": 2, "name": "Reza", "appointments": [{"doctor": "Dr. Jones"}]},
        ]
    }
    query = {"patients": {"name": True, "appointments": {"doctor": True}}}
    result = gql.resolve(query, data)
    assert result["patients"][0]["name"] == "Ali"
    assert result["patients"][0]["appointments"][0]["doctor"] == "Dr. Smith"
    assert "id" not in result["patients"][0]

def test_sse_format():
    msg = format_sse(SSEEvent(event="update", data='{"x":1}', id="42"))
    assert "event: update" in msg
    assert "data: {\"x\":1}" in msg
    assert "id: 42" in msg
    assert msg.endswith("\n\n")

def test_sse_broadcaster():
    bc = SSEBroadcaster()
    bc.subscribe("client1")
    bc.subscribe("client2")
    msgs = bc.broadcast("alert", {"msg": "test"})
    assert len(msgs) == 2
    assert all("event: alert" in m for m in msgs)
    bc.unsubscribe("client1")
    msgs = bc.broadcast("alert2", {})
    assert len(msgs) == 1

def test_api_gateway():
    gw = APIGateway()
    gw.add_route(GatewayRoute("/api/v1/patients", "http://patients-svc:8000", auth_required=True))
    gw.add_route(GatewayRoute("/api/v1/public", "http://public-svc:8000", rate_limit=2))
    r = gw.route("GET", "/api/v1/patients", user_authenticated=False)
    assert r["status"] == 401
    r = gw.route("GET", "/api/v1/patients", user_authenticated=True)
    assert r["status"] == "forwarded"
    gw.route("GET", "/api/v1/public")
    gw.route("GET", "/api/v1/public")
    r = gw.route("GET", "/api/v1/public")
    assert r["status"] == 429
    r = gw.route("GET", "/unknown")
    assert r["status"] == 404

def test_metrics():
    mc = MetricsCollector()
    mc.request_duration("/patients", 45.2)
    mc.request_duration("/patients", 52.1)
    mc.request_count("/patients", 200)
    mc.request_count("/patients", 500)
    summary = mc.summary()
    assert summary["total_metrics"] == 4
    assert summary["avg_duration_ms"] > 0
    assert mc.error_rate("/patients") == 0.5
