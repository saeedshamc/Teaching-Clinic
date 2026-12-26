"""Webhook delivery system: subscribe, sign, retry."""
import hmac, hashlib, json, time, uuid, urllib.request
from dataclasses import dataclass, field
from enum import Enum
from typing import Callable

class EventType(Enum):
    PATIENT_CREATED = "patient.created"
    PATIENT_UPDATED = "patient.updated"
    APPOINTMENT_BOOKED = "appointment.booked"
    APPOINTMENT_CANCELLED = "appointment.cancelled"
    PAYMENT_RECEIVED = "payment.received"
    REPORT_READY = "report.ready"

@dataclass
class WebhookSubscription:
    id: str
    url: str
    events: list[str]
    secret: str
    active: bool = True
    created_at: float = field(default_factory=time.time)

@dataclass
class WebhookDelivery:
    id: str
    subscription_id: str
    event_type: str
    payload: dict
    status: str = "pending"  # pending, delivered, failed
    attempts: int = 0
    last_attempt: float | None = None
    response_code: int | None = None
    response_body: str | None = None

class WebhookManager:
    """Manage webhook subscriptions and deliveries."""

    MAX_RETRIES = 5
    RETRY_DELAYS = [60, 300, 1800, 7200, 43200]  # 1m, 5m, 30m, 2h, 12h

    def __init__(self):
        self.subscriptions: dict[str, WebhookSubscription] = {}
        self.deliveries: dict[str, WebhookDelivery] = {}
        self._http_post = self._default_post  # injectable for testing

    def subscribe(self, url: str, events: list[str], secret: str) -> WebhookSubscription:
        """Create webhook subscription."""
        sub = WebhookSubscription(
            id=str(uuid.uuid4()), url=url, events=events, secret=secret)
        self.subscriptions[sub.id] = sub
        return sub

    def unsubscribe(self, sub_id: str) -> bool:
        if sub_id in self.subscriptions:
            self.subscriptions[sub_id].active = False
            return True
        return False

    def emit(self, event_type: str, data: dict) -> list[WebhookDelivery]:
        """Emit event to all matching subscriptions."""
        deliveries = []
        for sub in self.subscriptions.values():
            if not sub.active: continue
            if event_type not in sub.events and "*" not in sub.events: continue
            delivery = WebhookDelivery(
                id=str(uuid.uuid4()), subscription_id=sub.id,
                event_type=event_type,
                payload={"type": event_type, "data": data, "timestamp": time.time()},
            )
            self.deliveries[delivery.id] = delivery
            deliveries.append(delivery)
            self._deliver(delivery)
        return deliveries

    def _deliver(self, delivery: WebhookDelivery):
        """Attempt delivery with signature."""
        sub = self.subscriptions[delivery.subscription_id]
        body = json.dumps(delivery.payload).encode()
        signature = hmac.new(
            sub.secret.encode(), body, hashlib.sha256).hexdigest()

        headers = {
            "Content-Type": "application/json",
            "X-Webhook-Signature": f"sha256={signature}",
            "X-Webhook-Event": delivery.event_type,
            "X-Webhook-Delivery": delivery.id,
        }

        try:
            code, resp_body = self._http_post(sub.url, body, headers)
            delivery.response_code = code
            delivery.response_body = resp_body[:500] if resp_body else None
            if 200 <= code < 300:
                delivery.status = "delivered"
            else:
                delivery.status = "failed"
                self._schedule_retry(delivery)
        except Exception as e:
            delivery.status = "failed"
            delivery.response_body = str(e)
            self._schedule_retry(delivery)

        delivery.attempts += 1
        delivery.last_attempt = time.time()

    def _schedule_retry(self, delivery: WebhookDelivery):
        """Schedule retry if under max attempts."""
        if delivery.attempts < self.MAX_RETRIES:
            delay = self.RETRY_DELAYS[min(delivery.attempts, len(self.RETRY_DELAYS)-1)]
            # In production: use Celery/RQ to schedule
            # For now: mark for retry
            delivery.status = "pending"
        else:
            delivery.status = "failed"  # give up

    def retry_delivery(self, delivery_id: str) -> bool:
        """Manually retry a failed delivery."""
        d = self.deliveries.get(delivery_id)
        if not d or d.status == "delivered": return False
        d.attempts = 0  # reset
        self._deliver(d)
        return True

    def verify_signature(self, body: bytes, signature: str, secret: str) -> bool:
        """Verify webhook signature (for receiver side)."""
        expected = hmac.new(secret.encode(), body, hashlib.sha256).hexdigest()
        return hmac.compare_digest(f"sha256={expected}", signature)

    def _default_post(self, url: str, body: bytes, headers: dict):
        """Default HTTP POST — override for testing."""
        req = urllib.request.Request(url, data=body, headers=headers, method="POST")
        try:
            with urllib.request.urlopen(req, timeout=10) as resp:
                return resp.status, resp.read().decode()
        except urllib.error.HTTPError as e:
            return e.code, e.read().decode() if e.fp else ""
