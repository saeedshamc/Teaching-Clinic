import sys, os, time; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from replication_lab import *

def test_master_write_propagates():
    topo = ReplicationTopology()
    master = topo.add_master("m1")
    replica = topo.add_replica("r1", "m1")
    master.write("k", "v")
    assert replica.read("k") == "v"

def test_replica_readonly():
    topo = ReplicationTopology()
    master = topo.add_master("m1")
    replica = topo.add_replica("r1", "m1")
    with pytest.raises(RuntimeError):
        replica.write("k", "v")

def test_failover():
    topo = ReplicationTopology()
    master = topo.add_master("m1")
    replica = topo.add_replica("r1", "m1")
    master.write("k", "v1")
    new_master = topo.failover("r1")
    assert new_master.role == "master"
    assert new_master.read("k") == "v1"  # data preserved
    # Old master is now replica
    assert master.role == "replica"
    # Can write to new master
    new_master.write("k", "v2")
    assert master.read("k") == "v2"  # propagates back

def test_cascade_replication():
    topo = ReplicationTopology()
    m = topo.add_master("m")
    r1 = topo.add_replica("r1", "m")
    r2 = topo.add_replica("r2", "r1")  # replica of replica
    m.write("x", "y")
    assert r2.read("x") == "y"

def test_cluster_slot_distribution():
    # Same hashtag → same slot
    assert cluster_slot("{user1}:profile") == cluster_slot("{user1}:orders")
    # Different keys → likely different slots
    assert cluster_key_tag("{user1}:profile") == "user1"
    assert cluster_key_tag("{user2}:profile") == "user2"
    assert keys_same_slot("{user1}:a", "{user1}:b")
    assert not keys_same_slot("{user1}:a", "{user2}:a")
