"""Bulk operations for REST APIs: batch create/update/delete."""
from dataclasses import dataclass, field
from typing import Any

@dataclass
class BulkItemResult:
    index: int
    status: str  # "success" | "error"
    data: Any = None
    error: str | None = None

@dataclass
class BulkResult:
    total: int
    succeeded: int
    failed: int
    results: list[BulkItemResult] = field(default_factory=list)

class BulkProcessor:
    """Process bulk operations with per-item error handling."""

    MAX_BATCH = 100  # prevent abuse

    def __init__(self, items_store: dict):
        self.store = items_store

    def create_many(self, items: list[dict]) -> BulkResult:
        """Bulk create — each item independent."""
        if len(items) > self.MAX_BATCH:
            raise ValueError(f"Batch size {len(items)} exceeds max {self.MAX_BATCH}")
        results = []
        succeeded = failed = 0
        for i, item in enumerate(items):
            try:
                # validate required fields
                if "name" not in item:
                    raise ValueError("name is required")
                new_id = max(self.store.keys(), default=0) + 1
                self.store[new_id] = {"id": new_id, **item}
                results.append(BulkItemResult(i, "success", {"id": new_id}))
                succeeded += 1
            except Exception as e:
                results.append(BulkItemResult(i, "error", error=str(e)))
                failed += 1
        return BulkResult(len(items), succeeded, failed, results)

    def update_many(self, updates: list[dict]) -> BulkResult:
        """Bulk update — each item has id + fields to update."""
        if len(updates) > self.MAX_BATCH:
            raise ValueError(f"Batch size {len(updates)} exceeds max {self.MAX_BATCH}")
        results = []
        succeeded = failed = 0
        for i, upd in enumerate(updates):
            item_id = upd.get("id")
            try:
                if item_id not in self.store:
                    raise KeyError(f"Item {item_id} not found")
                fields = {k: v for k, v in upd.items() if k != "id"}
                self.store[item_id].update(fields)
                results.append(BulkItemResult(i, "success", self.store[item_id]))
                succeeded += 1
            except Exception as e:
                results.append(BulkItemResult(i, "error", error=str(e)))
                failed += 1
        return BulkResult(len(updates), succeeded, failed, results)

    def delete_many(self, ids: list[int]) -> BulkResult:
        """Bulk delete — returns deleted items."""
        if len(ids) > self.MAX_BATCH:
            raise ValueError(f"Batch size {len(ids)} exceeds max {self.MAX_BATCH}")
        results = []
        succeeded = failed = 0
        for i, item_id in enumerate(ids):
            try:
                if item_id not in self.store:
                    raise KeyError(f"Item {item_id} not found")
                deleted = self.store.pop(item_id)
                results.append(BulkItemResult(i, "success", deleted))
                succeeded += 1
            except Exception as e:
                results.append(BulkItemResult(i, "error", error=str(e)))
                failed += 1
        return BulkResult(len(ids), succeeded, failed, results)

# ---------- Transactional Bulk (all-or-nothing) ----------

class TransactionalBulkProcessor(BulkProcessor):
    """All-or-nothing bulk operations."""

    def create_many_atomic(self, items: list[dict]) -> BulkResult:
        """All items must succeed or none are created."""
        snapshot = dict(self.store)
        try:
            # validate all first
            for item in items:
                if "name" not in item:
                    raise ValueError("name is required")
            # then create all
            results = []
            for i, item in enumerate(items):
                new_id = max(self.store.keys(), default=0) + 1
                self.store[new_id] = {"id": new_id, **item}
                results.append(BulkItemResult(i, "success", {"id": new_id}))
            return BulkResult(len(items), len(items), 0, results)
        except Exception as e:
            self.store.clear()
            self.store.update(snapshot)  # rollback
            return BulkResult(len(items), 0, len(items),
                            [BulkItemResult(0, "error", error=str(e))])
