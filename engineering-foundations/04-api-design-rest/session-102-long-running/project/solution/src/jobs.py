"""Long-running operations: async job pattern for REST APIs."""
import uuid, time, threading
from dataclasses import dataclass, field
from enum import Enum
from typing import Callable, Any

class JobStatus(Enum):
    QUEUED = "queued"
    RUNNING = "running"
    SUCCEEDED = "succeeded"
    FAILED = "failed"
    CANCELLED = "cancelled"

@dataclass
class Job:
    id: str
    type: str
    status: JobStatus = JobStatus.QUEUED
    progress: float = 0.0  # 0-100
    result: Any = None
    error: str | None = None
    created_at: float = field(default_factory=time.time)
    started_at: float | None = None
    completed_at: float | None = None
    metadata: dict = field(default_factory=dict)

class JobQueue:
    """In-memory job queue (use Celery/RQ in production)."""

    def __init__(self, max_workers: int = 2):
        self.jobs: dict[str, Job] = {}
        self.queue: list[str] = []
        self._lock = threading.Lock()
        self._workers = []
        self.max_workers = max_workers

    def submit(self, job_type: str, func: Callable, *args, **kwargs) -> Job:
        """Submit a job for async execution."""
        job = Job(id=str(uuid.uuid4()), type=job_type)
        job.func = func
        job.args = args
        job.kwargs = kwargs
        with self._lock:
            self.jobs[job.id] = job
            self.queue.append(job.id)
        self._process_next()
        return job

    def _process_next(self):
        """Start processing if workers available."""
        with self._lock:
            if not self.queue: return
            job_id = self.queue.pop(0)
            job = self.jobs[job_id]
            if job.status != JobStatus.QUEUED: return

        # Run in thread
        t = threading.Thread(target=self._run_job, args=(job,), daemon=True)
        t.start()

    def _run_job(self, job: Job):
        job.status = JobStatus.RUNNING
        job.started_at = time.time()
        try:
            result = job.func(*job.args, **job.kwargs)
            job.result = result
            job.status = JobStatus.SUCCEEDED
            job.progress = 100.0
        except Exception as e:
            job.error = str(e)
            job.status = JobStatus.FAILED
        finally:
            job.completed_at = time.time()

    def get(self, job_id: str) -> Job | None:
        return self.jobs.get(job_id)

    def list(self, status: JobStatus | None = None) -> list[Job]:
        jobs = list(self.jobs.values())
        if status: jobs = [j for j in jobs if j.status == status]
        return sorted(jobs, key=lambda j: j.created_at, reverse=True)

    def cancel(self, job_id: str) -> bool:
        job = self.jobs.get(job_id)
        if not job: return False
        if job.status == JobStatus.QUEUED:
            job.status = JobStatus.CANCELLED
            if job_id in self.queue: self.queue.remove(job_id)
            return True
        return False  # can't cancel running

# ---------- REST-style Job API ----------

class JobAPI:
    """REST-style interface for long-running operations."""

    def __init__(self):
        self.queue = JobQueue()

    def create_operation(self, op_type: str, func: Callable, *args) -> dict:
        """POST /operations → returns job info."""
        job = self.queue.submit(op_type, func, *args)
        return {
            "id": job.id,
            "type": job.type,
            "status": job.status.value,
            "status_url": f"/api/v1/operations/{job.id}",
            "created_at": job.created_at,
        }

    def get_operation(self, job_id: str) -> dict | None:
        """GET /operations/{id} → job status."""
        job = self.queue.get(job_id)
        if not job: return None
        return {
            "id": job.id,
            "type": job.type,
            "status": job.status.value,
            "progress": job.progress,
            "result": job.result,
            "error": job.error,
            "created_at": job.created_at,
            "started_at": job.started_at,
            "completed_at": job.completed_at,
        }

    def list_operations(self, status: str | None = None) -> list[dict]:
        """GET /operations → list jobs."""
        s = JobStatus(status) if status else None
        return [self.get_operation(j.id) for j in self.queue.list(s)]
