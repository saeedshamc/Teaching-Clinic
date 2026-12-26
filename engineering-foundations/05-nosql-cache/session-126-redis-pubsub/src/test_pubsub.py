import sys, os, json; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from pubsub import *

@pytest.fixture
def r():
    return get_redis()

def test_pubsub_basic(r):
    broker = PubSubBroker(r)
    received = []
    broker.subscribe("alerts", lambda msg: received.append(msg))
    count = broker.publish("alerts", {"level": "warning", "msg": "test"})
    assert count == 1
    assert received[0]["msg"] == "test"

def test_pubsub_multiple_channels(r):
    broker = PubSubBroker(r)
    alerts = []
    events = []
    broker.subscribe("alerts", lambda m: alerts.append(m))
    broker.subscribe("events", lambda m: events.append(m))
    broker.publish("alerts", {"type": "alert"})
    broker.publish("events", {"type": "event"})
    assert len(alerts) == 1 and len(events) == 1

def test_stream_publish_read(r):
    sp = StreamProcessor(r)
    id1 = sp.publish_event("user.login", {"user": "u1"})
    id2 = sp.publish_event("user.logout", {"user": "u1"})
    assert id1 != id2
    events = sp.read_events(count=10)
    assert len(events) == 2
    assert events[0]["type"] == "user.login"
    assert events[1]["type"] == "user.logout"

def test_stream_consumer_group(r):
    sp = StreamProcessor(r)
    sp.publish_event("task.created", {"task": "t1"})
    sp.publish_event("task.completed", {"task": "t1"})
    sp.create_consumer_group("workers")
    # Two consumers
    events1 = sp.read_group("workers", "worker1", count=1)
    events2 = sp.read_group("workers", "worker2", count=1)
    assert len(events1) + len(events2) >= 1

def test_stream_ack(r):
    sp = StreamProcessor(r)
    sp.publish_event("msg", {"x": 1})
    sp.create_consumer_group("g1")
    events = sp.read_group("g1", "c1")
    assert len(events) == 1
    # Ack
    sp.ack("g1", events[0]["id"])
    # Pending should be 0
    info = r.xinfo_groups(sp.stream)
    assert info[0]["pending"] == 0 or info[0].get("pending", 0) == 0
