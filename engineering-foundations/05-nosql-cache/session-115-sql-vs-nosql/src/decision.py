"""SQL vs NoSQL decision framework."""
from enum import Enum
from dataclasses import dataclass

class WorkloadType(Enum):
    TRANSACTIONAL = "transactional"      # ACID required
    ANALYTICAL = "analytical"            # aggregations, reporting
    DOCUMENT = "document"                # flexible schema
    TIME_SERIES = "time_series"          # metrics, events
    GRAPH = "graph"                      # relationships
    KEY_VALUE = "key_value"              # sessions, cache
    SEARCH = "search"                    # full-text

@dataclass
class DatabaseChoice:
    name: str
    type: str  # "sql" or "nosql"
    reasons: list[str]
    tradeoffs: list[str]

def recommend_database(workload: WorkloadType, requirements: dict) -> list[DatabaseChoice]:
    """Recommend databases based on workload and requirements."""
    choices = []
    needs_acid = requirements.get("acid", False)
    needs_relational = requirements.get("relational", False)
    needs_scale = requirements.get("horizontal_scale", False)
    needs_flexibility = requirements.get("schema_flexibility", False)

    if workload == WorkloadType.TRANSACTIONAL and needs_acid:
        choices.append(DatabaseChoice(
            "PostgreSQL", "sql",
            ["ACID compliant", "mature", "JSON support", "full-text search"],
            ["vertical scaling preferred", "schema migrations needed"]
        ))
        if needs_scale:
            choices.append(DatabaseChoice(
                "CockroachDB", "sql",
                ["distributed SQL", "horizontal scaling", "ACID"],
                ["higher latency", "complexity"]
            ))

    if workload == WorkloadType.DOCUMENT or needs_flexibility:
        choices.append(DatabaseChoice(
            "MongoDB", "nosql",
            ["flexible schema", "horizontal scaling", "aggregation pipeline"],
            ["no multi-doc transactions (pre-4.0)", "eventual consistency"]
        ))

    if workload == WorkloadType.KEY_VALUE:
        choices.append(DatabaseChoice(
            "Redis", "nosql",
            ["in-memory speed", "rich data types", "pub/sub", "TTL"],
            ["memory limited", "persistence optional"]
        ))

    if workload == WorkloadType.TIME_SERIES:
        choices.append(DatabaseChoice(
            "TimescaleDB", "sql",
            ["time-series optimized", "SQL interface", "hypertables"],
            ["PostgreSQL required"]
        ))
        choices.append(DatabaseChoice(
            "InfluxDB", "nosql",
            ["purpose-built", "high write throughput"],
            ["limited query flexibility"]
        ))

    if workload == WorkloadType.SEARCH:
        choices.append(DatabaseChoice(
            "Elasticsearch", "nosql",
            ["full-text search", "aggregations", "scoring"],
            ["resource heavy", "not for transactions"]
        ))

    # Default: SQL for relational needs
    if needs_relational and not choices:
        choices.append(DatabaseChoice(
            "PostgreSQL", "sql",
            ["relational integrity", "JOINs", "mature ecosystem"],
            ["schema rigidity", "vertical scaling"]
        ))

    return choices

def compare_databases() -> dict:
    """Return comparison matrix."""
    return {
        "PostgreSQL": {"type": "sql", "scaling": "vertical", "schema": "fixed", "consistency": "strong", "use": "general purpose"},
        "MongoDB": {"type": "nosql", "scaling": "horizontal", "schema": "flexible", "consistency": "eventual", "use": "documents"},
        "Redis": {"type": "nosql", "scaling": "cluster", "schema": "key-value", "consistency": "strong", "use": "cache/sessions"},
        "Cassandra": {"type": "nosql", "scaling": "horizontal", "schema": "wide-column", "consistency": "tunable", "use": "write-heavy"},
        "DynamoDB": {"type": "nosql", "scaling": "managed", "schema": "key-value", "consistency": "eventual", "use": "AWS serverless"},
    }
