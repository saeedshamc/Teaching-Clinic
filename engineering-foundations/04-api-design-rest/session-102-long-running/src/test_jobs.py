import sys, os, time; sys.path.insert(0, os.path.dirname(__file__))
from jobs import *

def test_submit_and_get():
    api = JobAPI()
    def slow_task():
        time.sleep(0.1)
        return {"done": True}
    resp = api.create_operation("report", slow_task)
    assert "id" in resp and "status_url" in resp
    # wait for completion
    for _ in range(50):
        op = api.get_operation(resp["id"])
        if op["status"] == "succeeded": break
        time.sleep(0.05)
    assert op["status"] == "succeeded"
    assert op["result"] == {"done": True}
    assert op["progress"] == 100.0

def test_failed_job():
    api = JobAPI()
    def bad_task(): raise ValueError("boom")
    resp = api.create_operation("bad", bad_task)
    for _ in range(50):
        op = api.get_operation(resp["id"])
        if op["status"] == "failed": break
        time.sleep(0.05)
    assert op["status"] == "failed"
    assert "boom" in op["error"]

def test_list_operations():
    api = JobAPI()
    api.create_operation("t1", lambda: 1)
    api.create_operation("t2", lambda: 2)
    ops = api.list_operations()
    assert len(ops) >= 2
    # filter by status
    succeeded = api.list_operations(status="succeeded")
    assert all(o["status"] == "succeeded" for o in succeeded)

def test_cancel_queued():
    q = JobQueue(max_workers=0)  # don't auto-process
    job = Job(id="j1", type="test")
    job.func = lambda: None
    q.jobs["j1"] = job
    q.queue.append("j1")
    assert q.cancel("j1")
    assert q.get("j1").status == JobStatus.CANCELLED
