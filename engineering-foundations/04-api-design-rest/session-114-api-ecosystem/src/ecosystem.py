"""API ecosystem overview: GraphQL, gRPC, WebSocket/SSE, gateways, observability."""
import json, time
from dataclasses import dataclass, field
from enum import Enum
from typing import Any

# ---------- Protocol comparison ----------

class Protocol(Enum):
    REST = "rest"
    GRAPHQL = "graphql"
    GRPC = "grpc"
    WEBSOCKET = "websocket"
    SSE = "sse"

PROTOCOL_PROFILES = {
    Protocol.REST: {"style": "request-response", "data": "JSON", "use": "CRUD APIs", "complexity": "low"},
    Protocol.GRAPHQL: {"style": "query language", "data": "JSON", "use": "flexible clients, BFF", "complexity": "medium"},
    Protocol.GRPC: {"style": "RPC", "data": "Protobuf", "use": "microservices, high perf", "complexity": "high"},
    Protocol.WEBSOCKET: {"style": "bidirectional", "data": "any", "use": "real-time chat/games", "complexity": "high"},
    Protocol.SSE: {"style": "server-push", "data": "text/event-stream", "use": "notifications, feeds", "complexity": "medium"},
}

def recommend_protocol(use_case: str) -> Protocol:
    """Simple protocol recommendation."""
    use_case = use_case.lower()
    if "real-time" in use_case or "chat" in use_case: return Protocol.WEBSOCKET
    if "notification" in use_case or "feed" in use_case or "stream" in use_case: return Protocol.SSE
    if "microservice" in use_case or "internal" in use_case: return Protocol.GRPC
    if "flexible" in use_case or "mobile" in use_case or "bff" in use_case: return Protocol.GRAPHQL
    return Protocol.REST

# ---------- GraphQL (simplified) ----------

@dataclass
class GraphQLField:
    name: str
    type: str
    resolver: Any = None

class SimpleGraphQL:
    """Simplified GraphQL-like query resolver."""

    def __init__(self):
        self.types: dict[str, dict[str, GraphQLField]] = {}
        self.data: dict = {}

    def define_type(self, type_name: str, fields: dict):
        self.types[type_name] = {k: GraphQLField(k, v) for k, v in fields.items()}

    def resolve(self, query: dict, data: dict) -> dict:
        """Resolve a query like {'patients': {'name': True, 'appointments': {'doctor': True}}}"""
        result = {}
        for field_name, subquery in query.items():
            items = data.get(field_name, [])
            if isinstance(items, list):
                result[field_name] = [self._resolve_item(subquery, item) for item in items]
            else:
                result[field_name] = self._resolve_item(subquery, items)
        return result

    def _resolve_item(self, subquery, item):
        if not isinstance(subquery, dict): return item
        result = {}
        for k, v in subquery.items():
            if k == "__typename": result[k] = "Object"
            else:
                val = item.get(k)
                if isinstance(v, dict):
                    if isinstance(val, list):
                        result[k] = [self._resolve_item(v, el) for el in val]
                    else:
                        result[k] = self._resolve_item(v, val or {})
                else:
                    result[k] = val
        return result

# ---------- SSE (Server-Sent Events) ----------

@dataclass
class SSEEvent:
    event: str
    data: str
    id: str | None = None
    retry: int | None = None

def format_sse(event: SSEEvent) -> str:
    """Format event for text/event-stream."""
    lines = []
    if event.id: lines.append(f"id: {event.id}")
    if event.event: lines.append(f"event: {event.event}")
    if event.retry: lines.append(f"retry: {event.retry}")
    lines.append(f"data: {event.data}")
    return "\n".join(lines) + "\n\n"

class SSEBroadcaster:
    """Simple SSE broadcaster."""

    def __init__(self):
        self.subscribers: list[dict] = []
        self._event_id = 0

    def subscribe(self, client_id: str):
        self.subscribers.append({"id": client_id, "events": []})

    def unsubscribe(self, client_id: str):
        self.subscribers = [s for s in self.subscribers if s["id"] != client_id]

    def broadcast(self, event: str, data: dict) -> list[str]:
        """Broadcast event to all subscribers. Returns formatted messages."""
        self._event_id += 1
        msg = format_sse(SSEEvent(event=event, data=json.dumps(data), id=str(self._event_id)))
        for sub in self.subscribers:
            sub["events"].append(msg)
        return [msg] * len(self.subscribers)

# ---------- API Gateway ----------

@dataclass
class GatewayRoute:
    path_prefix: str
    target_url: str
    methods: list[str] = field(default_factory=lambda: ["GET", "POST"])
    rate_limit: int | None = None
    auth_required: bool = False

class APIGateway:
    """Simplified API gateway: routing, auth, rate limiting."""

    def __init__(self):
        self.routes: list[GatewayRoute] = []
        self.request_count: dict[str, int] = {}

    def add_route(self, route: GatewayRoute):
        self.routes.append(route)

    def route(self, method: str, path: str, user_authenticated: bool = False) -> dict:
        """Route a request. Returns route info or error."""
        for route in self.routes:
            if path.startswith(route.path_prefix):
                if method not in route.methods:
                    return {"error": "method not allowed", "status": 405}
                if route.auth_required and not user_authenticated:
                    return {"error": "unauthorized", "status": 401}
                if route.rate_limit:
                    key = f"{route.path_prefix}:{method}"
                    self.request_count[key] = self.request_count.get(key, 0) + 1
                    if self.request_count[key] > route.rate_limit:
                        return {"error": "rate limited", "status": 429}
                return {
                    "target": route.target_url,
                    "path": path,
                    "method": method,
                    "status": "forwarded",
                }
        return {"error": "not found", "status": 404}

# ---------- Observability ----------

@dataclass
class APIMetric:
    name: str
    value: float
    labels: dict = field(default_factory=dict)
    timestamp: float = field(default_factory=time.time)

class MetricsCollector:
    """Collect API metrics."""

    def __init__(self):
        self.metrics: list[APIMetric] = []

    def record(self, name: str, value: float, **labels):
        self.metrics.append(APIMetric(name, value, labels))

    def request_duration(self, endpoint: str, duration_ms: float):
        self.record("http_request_duration_ms", duration_ms, endpoint=endpoint)

    def request_count(self, endpoint: str, status: int):
        self.record("http_requests_total", 1, endpoint=endpoint, status=str(status))

    def error_rate(self, endpoint: str, window_seconds: int = 60) -> float:
        """Calculate error rate in last N seconds."""
        now = time.time()
        recent = [m for m in self.metrics
                  if m.name == "http_requests_total" and now - m.timestamp < window_seconds]
        if not recent: return 0.0
        errors = sum(1 for m in recent if m.labels.get("status", "").startswith("5"))
        return errors / len(recent)

    def summary(self) -> dict:
        """Get metrics summary."""
        durations = [m.value for m in self.metrics if m.name == "http_request_duration_ms"]
        return {
            "total_metrics": len(self.metrics),
            "avg_duration_ms": sum(durations) / len(durations) if durations else 0,
            "p95_duration_ms": sorted(durations)[int(len(durations) * 0.95)] if durations else 0,
        }
