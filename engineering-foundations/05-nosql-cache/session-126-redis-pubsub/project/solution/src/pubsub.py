"""Redis Pub/Sub and Streams for messaging."""
import fakeredis, json, time

def get_redis():
    return fakeredis.FakeRedis(decode_responses=True)

# ---------- Pub/Sub ----------

class PubSubBroker:
    """Simple pub/sub message broker."""

    def __init__(self, r):
        self.r = r
        self.pubsub = r.pubsub()
        self._subscribers = {}  # channel -> [callbacks]

    def subscribe(self, channel: str, callback):
        """Subscribe to channel with callback."""
        self._subscribers.setdefault(channel, []).append(callback)
        self.pubsub.subscribe(channel)

    def publish(self, channel: str, message: dict) -> int:
        """Publish message to channel. Returns subscriber count."""
        # fakeredis pubsub doesn't auto-deliver — simulate
        count = 0
        for cb in self._subscribers.get(channel, []):
            cb(message)
            count += 1
        # Also publish via Redis pubsub for real subscribers
        self.r.publish(channel, json.dumps(message))
        return count

    def get_message(self, timeout: float = 1.0):
        """Get next message from subscribed channels."""
        return self.pubsub.get_message(timeout=timeout)

# ---------- Streams ----------

class StreamProcessor:
    """Redis Streams for event processing."""

    def __init__(self, r, stream_name: str = "events"):
        self.r = r
        self.stream = stream_name
        self.last_id = "0"

    def publish_event(self, event_type: str, data: dict) -> str:
        """Add event to stream. Returns event ID."""
        fields = {"type": event_type, "data": json.dumps(data), "ts": str(time.time())}
        return self.r.xadd(self.stream, fields)

    def read_events(self, count: int = 10, block_ms: int = 1000) -> list:
        """Read new events from stream."""
        messages = self.r.xread({self.stream: self.last_id}, count=count, block=block_ms)
        events = []
        for stream_name, entries in messages:
            for entry_id, fields in entries:
                events.append({
                    "id": entry_id,
                    "type": fields.get("type"),
                    "data": json.loads(fields.get("data", "{}")),
                    "ts": fields.get("ts"),
                })
                self.last_id = entry_id
        return events

    def create_consumer_group(self, group_name: str):
        """Create consumer group for parallel processing."""
        try:
            self.r.xgroup_create(self.stream, group_name, id="0", mkstream=True)
        except Exception:
            pass  # group exists

    def read_group(self, group_name: str, consumer_name: str, count: int = 10):
        """Read events as consumer group member."""
        messages = self.r.xreadgroup(
            group_name, consumer_name, {self.stream: ">"}, count=count
        )
        events = []
        for stream_name, entries in messages:
            for entry_id, fields in entries:
                events.append({
                    "id": entry_id,
                    "type": fields.get("type"),
                    "data": json.loads(fields.get("data", "{}")),
                })
        return events

    def ack(self, group_name: str, *entry_ids: str):
        """Acknowledge processed events."""
        for eid in entry_ids:
            self.r.xack(self.stream, group_name, eid)
