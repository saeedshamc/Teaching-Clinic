"""MongoDB transactions & replica set concepts.
mongomock does not support sessions — this simulates transaction semantics
for learning; production code uses client.start_session() + with_transaction()."""
import mongomock, copy
from datetime import datetime

def get_db():
    return mongomock.MongoClient().clinic

# ---------- Simulated Transaction (snapshot + rollback) ----------

class Transaction:
    """Simulate multi-document transaction with snapshot isolation."""

    def __init__(self, db):
        self.db = db
        self.snapshot = {}   # collection -> {doc_key: doc}
        self.writes = []     # list of (collection, filter, update_op)
        self.committed = False

    def snapshot_collection(self, collection_name: str):
        """Snapshot a collection before writes."""
        coll = self.db[collection_name]
        self.snapshot[collection_name] = {
            str(doc.get("_id")): copy.deepcopy(doc)
            for doc in coll.find()
        }

    def update_one(self, collection: str, filter_: dict, update: dict):
        """Queue an update within transaction."""
        self.writes.append(("update", collection, filter_, update))
        # Apply immediately for simulation
        if "$set" in update:
            self.db[collection].update_one(filter_, {"$set": update["$set"]})
        elif "$inc" in update:
            self.db[collection].update_one(filter_, {"$inc": update["$inc"]})

    def insert_one(self, collection: str, doc: dict):
        self.writes.append(("insert", collection, None, doc))
        self.db[collection].insert_one(doc)

    def commit(self):
        """Commit transaction — writes already applied."""
        self.committed = True
        return True

    def abort(self):
        """Rollback — restore snapshot."""
        for coll_name, docs in self.snapshot.items():
            coll = self.db[coll_name]
            coll.delete_many({})
            if docs:
                coll.insert_many(list(docs.values()))
        self.committed = False
        return True

class TransactionManager:
    """Manage transactions across collections."""

    def __init__(self, db):
        self.db = db

    def transfer_funds(self, from_account: str, to_account: str, amount: float):
        """Atomic transfer: debit + credit in one transaction."""
        tx = Transaction(self.db)
        # Snapshot both accounts collection
        tx.snapshot_collection("accounts")
        try:
            # Debit
            account = self.db.accounts.find_one({"_id": from_account})
            target = self.db.accounts.find_one({"_id": to_account})
            if not account or account["balance"] < amount:
                raise ValueError("Insufficient funds")
            if not target:
                raise ValueError("Target account not found")
            tx.update_one("accounts", {"_id": from_account},
                          {"$inc": {"balance": -amount}})
            # Credit
            tx.update_one("accounts", {"_id": to_account},
                          {"$inc": {"balance": amount}})
            # Record transaction
            tx.insert_one("transactions", {
                "from": from_account, "to": to_account,
                "amount": amount, "ts": datetime.utcnow(),
            })
            tx.commit()
            return {"success": True}
        except Exception as e:
            tx.abort()
            return {"success": False, "error": str(e)}

# ---------- Replica Set Concepts ----------

class ReplicaSetTopology:
    """Model replica set topology for learning."""

    def __init__(self):
        self.members = {}  # name -> {role, state}

    def add_member(self, name: str, role: str = "secondary"):
        """role: primary, secondary, arbiter"""
        self.members[name] = {"role": role, "state": "up", "lag": 0}

    def set_primary(self, name: str):
        """Promote member to primary, demote others."""
        for m in self.members.values():
            if m["role"] == "primary":
                m["role"] = "secondary"
        self.members[name]["role"] = "primary"

    def write_concern(self, w: int | str) -> dict:
        """Write concern: how many nodes must acknowledge."""
        return {"w": w, "j": True}  # j=true = journal

    def read_preference(self, mode: str) -> str:
        """Read preference modes."""
        modes = {
            "primary": "read from primary only (strong consistency)",
            "primaryPreferred": "primary, fallback to secondary",
            "secondary": "read from secondary (eventual consistency)",
            "nearest": "read from lowest latency node",
        }
        return modes.get(mode, "unknown")

    def failover(self, failed_primary: str) -> str | None:
        """Simulate failover: elect new primary."""
        if self.members.get(failed_primary, {}).get("role") != "primary":
            return None
        self.members[failed_primary]["state"] = "down"
        # Elect most up-to-date secondary
        candidates = [n for n, m in self.members.items()
                      if m["role"] == "secondary" and m["state"] == "up"]
        if not candidates: return None
        new_primary = min(candidates, key=lambda n: self.members[n]["lag"])
        self.set_primary(new_primary)
        return new_primary
