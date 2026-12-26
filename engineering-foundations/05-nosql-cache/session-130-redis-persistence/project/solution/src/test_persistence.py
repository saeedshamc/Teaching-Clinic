import sys, os; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from persistence_lab import *

def test_config_validation_good():
    issues = validate_redis_config(MIXED_CONFIG)
    assert issues == []

def test_config_validation_missing_save():
    issues = validate_redis_config("appendonly yes\n")
    assert any("save" in i for i in issues)

def test_config_validation_no_aof():
    issues = validate_redis_config("save 900 1\n")
    assert any("AOF" in i for i in issues)

def test_config_validation_unsafe_fsync():
    issues = validate_redis_config("appendonly yes\nappendfsync no\n")
    assert any("appendfsync" in i for i in issues)

def test_simulator_aof_recovery():
    sim = PersistenceSimulator()
    sim.write("a", 1, timestamp=100)
    sim.write("b", 2, timestamp=200)
    sim.snapshot_rdb(timestamp=150)  # snapshot has only 'a'
    sim.write("c", 3, timestamp=300)
    sim.crash(timestamp=350)
    recovered = sim.recover_aof()
    assert recovered == {"a": 1, "b": 2, "c": 3}

def test_simulator_rdb_loss():
    sim = PersistenceSimulator()
    sim.write("a", 1, timestamp=100)
    sim.snapshot_rdb(timestamp=100)
    sim.write("b", 2, timestamp=200)  # after snapshot
    sim.crash(timestamp=250)
    recovered = sim.recover_rdb()
    assert recovered == {"a": 1}  # 'b' lost!
    assert "b" not in recovered

def test_simulator_mixed_best():
    sim = PersistenceSimulator()
    sim.write("a", 1, timestamp=100)
    sim.snapshot_rdb(timestamp=100)
    sim.write("b", 2, timestamp=200)
    sim.crash(timestamp=250)
    recovered = sim.recover_aof_rdb()
    assert recovered == {"a": 1, "b": 2}  # best of both
