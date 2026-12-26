import sys, os; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from performance import *

@pytest.fixture
def db():
    d = get_db()
    d.patients.insert_many([
        {"name": f"P{i}", "email": f"p{i}@t.com", "status": "active" if i % 2 else "inactive"}
        for i in range(1000)
    ])
    return d

def test_query_analyzer(db):
    qa = QueryAnalyzer(db)
    result = qa.profile_query("patients", {"status": "active"}, iterations=10)
    assert result["avg_ms"] >= 0
    assert result["iterations"] == 10

def test_index_recommendations(db):
    qa = QueryAnalyzer(db)
    rec = qa.index_recommendations("patients")
    assert "existing_indexes" in rec
    assert "recommendation" in rec

def test_covered_query(db):
    plan = covered_query_demo(db)
    # mongomock may not fully support explain — just check it doesn't crash
    assert plan is not None

def test_backup_commands():
    bm = BackupManager()
    cmd = bm.mongodump_command("clinic", "/backup")
    assert "mongodump" in cmd and "clinic" in cmd
    restore = bm.mongorestore_command("/backup/clinic")
    assert "mongorestore" in restore

def test_snapshot_backup():
    bm = BackupManager()
    snap = bm.filesystem_snapshot("/data/db")
    assert snap["method"] == "filesystem_snapshot"
    assert len(snap["steps"]) == 4

def test_incremental_backup():
    bm = BackupManager()
    inc = bm.incremental_backup("ts:12345")
    assert inc["method"] == "oplog"
    assert "ts:12345" in inc["position"]

def test_backup_schedule():
    bm = BackupManager()
    sched = bm.backup_schedule()
    assert "full" in sched and "incremental" in sched
    assert "test_restore" in sched
