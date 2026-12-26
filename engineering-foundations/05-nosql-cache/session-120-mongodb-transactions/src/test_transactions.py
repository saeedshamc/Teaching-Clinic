import sys, os; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from transactions import *

@pytest.fixture
def db():
    d = get_db()
    d.accounts.insert_many([
        {"_id": "acc1", "balance": 1000},
        {"_id": "acc2", "balance": 500},
    ])
    return d

def test_successful_transfer(db):
    tm = TransactionManager(db)
    result = tm.transfer_funds("acc1", "acc2", 200)
    assert result["success"]
    assert db.accounts.find_one({"_id": "acc1"})["balance"] == 800
    assert db.accounts.find_one({"_id": "acc2"})["balance"] == 700
    # Transaction recorded
    assert db.transactions.count_documents({}) == 1

def test_insufficient_funds(db):
    tm = TransactionManager(db)
    result = tm.transfer_funds("acc1", "acc2", 5000)
    assert not result["success"]
    # Balances unchanged (rollback)
    assert db.accounts.find_one({"_id": "acc1"})["balance"] == 1000
    assert db.accounts.find_one({"_id": "acc2"})["balance"] == 500
    assert db.transactions.count_documents({}) == 0

def test_missing_account(db):
    tm = TransactionManager(db)
    result = tm.transfer_funds("acc1", "nonexistent", 100)
    assert not result["success"]
    assert "not found" in result["error"]
    # No partial writes
    assert db.accounts.find_one({"_id": "acc1"})["balance"] == 1000
    assert db.transactions.count_documents({}) == 0

def test_replica_set():
    rs = ReplicaSetTopology()
    rs.add_member("mongo1", "primary")
    rs.add_member("mongo2", "secondary")
    rs.add_member("mongo3", "secondary")
    assert rs.members["mongo1"]["role"] == "primary"
    # Failover
    new_primary = rs.failover("mongo1")
    assert new_primary in ("mongo2", "mongo3")
    assert rs.members[new_primary]["role"] == "primary"
    assert rs.members["mongo1"]["state"] == "down"

def test_write_read_concern():
    rs = ReplicaSetTopology()
    wc = rs.write_concern(w=2)
    assert wc["w"] == 2 and wc["j"] is True
    assert "strong" in rs.read_preference("primary")
    assert "eventual" in rs.read_preference("secondary")
