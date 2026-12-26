import sys, os; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from data_types import *

@pytest.fixture
def r():
    return get_redis()

def test_strings(r):
    result = string_demo(r)
    assert result["get"] == "Ali"
    assert result["incr"] == 1
    assert result["getrange"] == "Ali R."
    # TTL
    assert r.ttl("session:abc") > 0

def test_hashes(r):
    result = hash_demo(r)
    assert result["hget"] == "Ali"
    assert result["hgetall"]["city"] == "Tehran"
    assert result["hgetall"]["visits"] == "1"
    assert result["hexists"]

def test_lists(r):
    result = list_demo(r)
    assert result["llen"] >= 1
    assert "task0" in result["lrange"] or result["lpop"] == "task0"
    # Queue behavior
    r.rpush("q", "a", "b")
    assert r.lpop("q") == "a"  # FIFO

def test_sets(r):
    result = set_demo(r)
    assert "tech" in result["smembers"]
    assert "database" in result["smembers"]
    assert result["scard"] == 4  # tech, python, api, database
    assert "python" in result["inter"]  # common to both posts

def test_sorted_sets(r):
    result = zset_demo(r)
    assert result["zrank"] == 0  # player2 has highest score
    assert result["zscore"] == 120.0
    assert result["zcard"] == 3
    # Leaderboard order
    top = result["zrevrange"][0]
    assert top[0] == "player2"

def test_hyperloglog(r):
    result = hyperloglog_demo(r)
    # 5000 unique visitors (approximate)
    assert 4500 < result["pfcount"] < 5500

def test_streams(r):
    result = stream_demo(r)
    assert result["xlen"] == 2
