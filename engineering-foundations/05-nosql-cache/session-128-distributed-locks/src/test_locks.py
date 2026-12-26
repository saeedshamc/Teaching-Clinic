import sys, os, time; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from locks import *

@pytest.fixture
def r():
    return get_redis()

def test_basic_lock(r):
    lock = DistributedLock(r, "resource1", timeout_ms=5000)
    assert lock.acquire()
    # Second lock can't acquire
    lock2 = DistributedLock(r, "resource1")
    assert not lock2.acquire(blocking=False)
    # Release
    assert lock.release()
    # Now can acquire
    assert lock2.acquire(blocking=False)
    lock2.release()

def test_lock_timeout(r):
    lock = DistributedLock(r, "resource2", timeout_ms=200)
    assert lock.acquire()
    # Don't release — wait for expiry
    time.sleep(0.3)
    lock2 = DistributedLock(r, "resource2")
    assert lock2.acquire(blocking=False)  # expired → can acquire
    lock2.release()

def test_release_only_owner(r):
    lock1 = DistributedLock(r, "resource3", timeout_ms=100)
    lock1.acquire()
    # Simulate lock1 losing ownership (expired + someone else got it)
    r.delete("lock:resource3")
    lock2 = DistributedLock(r, "resource3", timeout_ms=5000)
    lock2.acquire()
    # lock1 tries to release — should fail (not owner)
    assert not lock1.release()
    # lock2 still owns
    assert lock2.release()

def test_fencing_token(r):
    fl = FencedLock(r, "counter")
    assert fl.acquire()
    token1 = fl.fencing_token
    assert token1 > 0
    fl.release()
    # Second acquire → higher token
    fl2 = FencedLock(r, "counter")
    assert fl2.acquire()
    assert fl2.fencing_token > token1
    # Old token write is stale
    assert fl2.is_stale_write(token1)
    assert not fl2.is_stale_write(fl2.fencing_token)
    fl2.release()

def test_lock_manager(r):
    lm = LockManager(r)
    result = lm.with_lock("task", lambda: "done")
    assert result == "done"
    # try_lock when locked
    lock = DistributedLock(r, "busy", timeout_ms=5000)
    lock.acquire()
    result = lm.try_lock("busy", lambda: "should not run")
    assert result is None
    lock.release()
