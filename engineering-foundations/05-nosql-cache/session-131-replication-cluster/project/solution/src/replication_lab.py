"""Redis replication & clustering concepts — simulation + config."""
import fakeredis, time

# ---------- Replication config ----------

MASTER_CONFIG = """
bind 0.0.0.0
port 6379
replicaof ""
"""

REPLICA_CONFIG = """
bind 0.0.0.0
port 6380
replicaof master-host 6379
replica-read-only yes
repl-diskless-sync yes
"""

# ---------- Simulated replication ----------

class SimulatedRedisNode:
    """Simulate a Redis node for replication testing."""

    def __init__(self, name: str, role: str = "master"):
        self.name = name
        self.role = role  # master | replica
        self.data = {}
        self.replicas = []
        self.master = None
        self.replication_lag = 0  # ms

    def write(self, key, value):
        """Write — propagates to replicas async."""
        if self.role == "replica":
            raise RuntimeError("Replica is read-only")
        self.data[key] = value
        for replica in self.replicas:
            replica._replicate(key, value)

    def _replicate(self, key, value, lag_ms: int = 0):
        """Receive replication from master."""
        time.sleep(lag_ms / 1000)
        self.data[key] = value
        # Cascade to sub-replicas
        for sub in self.replicas:
            sub._replicate(key, value)

    def read(self, key):
        return self.data.get(key)

class ReplicationTopology:
    """Manage master + replicas topology."""

    def __init__(self):
        self.nodes = {}

    def add_master(self, name: str) -> SimulatedRedisNode:
        node = SimulatedRedisNode(name, "master")
        self.nodes[name] = node
        return node

    def add_replica(self, name: str, master_name: str) -> SimulatedRedisNode:
        master = self.nodes[master_name]
        replica = SimulatedRedisNode(name, "replica")
        replica.master = master
        master.replicas.append(replica)
        self.nodes[name] = replica
        return replica

    def failover(self, replica_name: str) -> SimulatedRedisNode:
        """Promote replica to master."""
        replica = self.nodes[replica_name]
        old_master = replica.master
        # Replica becomes master
        replica.role = "master"
        replica.master = None
        # Old master becomes replica of new master
        old_master.role = "replica"
        old_master.master = replica
        old_master.replicas = []
        replica.replicas.append(old_master)
        return replica

# ---------- Cluster concepts ----------

def cluster_slot(key: str) -> int:
    """CRC16 hash of hashtag → 16384 slots."""
    return hash(cluster_key_tag(key)) % 16384

def cluster_key_tag(key: str) -> str:
    """Extract hashtag from key like {user1}:profile → user1."""
    if "{" in key and "}" in key:
        start = key.index("{") + 1
        end = key.index("}")
        if start < end:
            return key[start:end]
    return key

def keys_same_slot(key1: str, key2: str) -> bool:
    """Check if two keys hash to same slot (for multi-key ops)."""
    return cluster_slot(cluster_key_tag(key1)) == cluster_slot(cluster_key_tag(key2))
