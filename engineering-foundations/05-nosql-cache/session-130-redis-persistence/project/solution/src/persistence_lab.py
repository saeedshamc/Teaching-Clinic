"""Redis persistence lab: RDB snapshots vs AOF — simulation + config validation."""
import fakeredis, json, os, time, tempfile

# ---------- Config validation ----------

def validate_redis_config(config_text: str) -> list[str]:
    """Validate Redis config for persistence best practices. Returns issues."""
    issues = []
    lines = [l.strip() for l in config_text.splitlines() if l.strip() and not l.startswith("#")]
    settings = {}
    for line in lines:
        if " " in line:
            k, v = line.split(None, 1)
            settings[k] = v

    # RDB
    if "save" not in settings:
        issues.append("No 'save' directive — RDB snapshots disabled")
    else:
        save = settings["save"]
        if save == "\"\"":
            issues.append("RDB explicitly disabled (save \"\")")

    # AOF
    if settings.get("appendonly", "no") != "yes":
        issues.append("AOF disabled — recommend appendonly yes for durability")
    if settings.get("appendfsync", "everysec") == "no":
        issues.append("appendfsync no — data loss window up to OS buffer flush")

    # Mixed concerns
    if settings.get("maxmemory-policy") == "noeviction":
        issues.append("noeviction with persistence can cause write failures on full memory")

    return issues

# ---------- Persistence simulation ----------

class PersistenceSimulator:
    """Simulate RDB vs AOF behavior under failure."""

    def __init__(self):
        self.data = {}
        self.rdb_snapshot = {}
        self.aof_log = []  # list of (op, key, value)
        self.last_snapshot_time = 0
        self.crash_time = None

    def write(self, key, value, timestamp):
        """Write operation — goes to memory + AOF immediately."""
        self.data[key] = value
        self.aof_log.append(("SET", key, value, timestamp))

    def snapshot_rdb(self, timestamp):
        """Take RDB snapshot — copies current data."""
        self.rdb_snapshot = dict(self.data)
        self.last_snapshot_time = timestamp

    def crash(self, timestamp):
        """Simulate crash — data loss depends on persistence mode."""
        self.crash_time = timestamp

    def recover_aof(self) -> dict:
        """Recover from AOF — replay all logged writes."""
        recovered = {}
        for op, key, value, ts in self.aof_log:
            if self.crash_time is None or ts <= self.crash_time:
                recovered[key] = value
        return recovered

    def recover_rdb(self) -> dict:
        """Recover from RDB — only data up to last snapshot."""
        return dict(self.rdb_snapshot)

    def recover_aof_rdb(self) -> dict:
        """Recover from AOF+RDB (recommended) — RDB base + AOF replay since."""
        recovered = dict(self.rdb_snapshot)
        for op, key, value, ts in self.aof_log:
            if ts > self.last_snapshot_time:
                recovered[key] = value
        return recovered

# ---------- Real Redis config examples ----------

RDB_CONFIG = """
save 900 1
save 300 10
save 60 10000
dir /var/lib/redis
dbfilename dump.rdb
"""

AOF_CONFIG = """
appendonly yes
appendfilename "appendonly.aof"
appendfsync everysec
auto-aof-rewrite-percentage 100
auto-aof-rewrite-min-size 64mb
"""

MIXED_CONFIG = """
save 900 1
appendonly yes
appendfsync everysec
dir /var/lib/redis
"""
