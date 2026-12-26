"""Redis data types demo (fakeredis — same API as redis-py)."""
import fakeredis
import json

def get_redis():
    """Get fake Redis client. Production: redis.Redis(host='localhost', port=6379)"""
    return fakeredis.FakeRedis(decode_responses=True)

# ---------- Strings ----------

def string_demo(r):
    """Strings: most basic type."""
    r.set("user:1:name", "Ali")
    r.set("user:1:age", "30")
    r.setex("session:abc", 3600, "token123")  # with TTL
    return {
        "get": r.get("user:1:name"),
        "incr": r.incr("user:1:visits"),
        "append": r.append("user:1:name", " R."),
        "getrange": r.getrange("user:1:name", 0, 5),
    }

# ---------- Hashes ----------

def hash_demo(r):
    """Hashes: field-value maps."""
    r.hset("user:1", mapping={"name": "Ali", "age": "30", "city": "Tehran"})
    r.hset("user:1", "email", "ali@test.com")
    r.hincrby("user:1", "visits", 1)
    return {
        "hgetall": r.hgetall("user:1"),
        "hget": r.hget("user:1", "name"),
        "hmget": r.hmget("user:1", "name", "age"),
        "hexists": r.hexists("user:1", "email"),
    }

# ---------- Lists ----------

def list_demo(r):
    """Lists: ordered collections."""
    r.rpush("queue:tasks", "task1", "task2", "task3")
    r.lpush("queue:tasks", "task0")
    r.lpush("notifications:user1", "msg1", "msg2")
    r.ltrim("notifications:user1", 0, 99)  # keep last 100
    return {
        "lrange": r.lrange("queue:tasks", 0, -1),
        "llen": r.llen("queue:tasks"),
        "lpop": r.lpop("queue:tasks"),
        "rpop": r.rpop("queue:tasks"),
        "lindex": r.lindex("queue:tasks", 0),
    }

# ---------- Sets ----------

def set_demo(r):
    """Sets: unique unordered collections."""
    r.sadd("tags:post1", "tech", "python", "api")
    r.sadd("tags:post1", "tech", "database")  # tech already exists
    r.sadd("tags:post2", "python", "web")
    r.sinter("tags:post1", "tags:post2")  # intersection
    r.sunion("tags:post1", "tags:post2")  # union
    r.sdiff("tags:post1", "tags:post2")   # difference
    return {
        "smembers": sorted(r.smembers("tags:post1")),
        "scard": r.scard("tags:post1"),
        "sismember": r.sismember("tags:post1", "tech"),
        "inter": sorted(r.sinter("tags:post1", "tags:post2")),
    }

# ---------- Sorted Sets ----------

def zset_demo(r):
    """Sorted sets: score-ordered unique members (leaderboards!)."""
    r.zadd("leaderboard", {"player1": 100, "player2": 250, "player3": 150})
    r.zadd("leaderboard", {"player1": 120})  # update score
    r.zincrby("leaderboard", 50, "player3")
    return {
        "zrevrange": r.zrevrange("leaderboard", 0, -1, withscores=True),
        "zrank": r.zrevrank("leaderboard", "player2"),
        "zscore": r.zscore("leaderboard", "player1"),
        "zcard": r.zcard("leaderboard"),
    }

# ---------- HyperLogLog ----------

def hyperloglog_demo(r):
    """HyperLogLog: approximate unique count (0.81% error)."""
    for i in range(10000):
        r.pfadd("visitors:today", f"visitor_{i % 5000}")
    return {"pfcount": r.pfcount("visitors:today")}

# ---------- Streams ----------

def stream_demo(r):
    """Streams: append-only log (session-126 deep dive)."""
    r.xadd("events", {"type": "click", "user": "u1"})
    r.xadd("events", {"type": "purchase", "user": "u2"})
    return {"xlen": r.xlen("events")}
