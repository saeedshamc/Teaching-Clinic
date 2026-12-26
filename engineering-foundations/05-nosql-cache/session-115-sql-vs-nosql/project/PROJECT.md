# پروژه: Database Decision Matrix

## spec
یک decision matrix بسازید:
- `Workload` با dimensions: data_type, scale, consistency, query_pattern
- `Database` با capabilities: ACID, horizontal_scale, schema_flexibility
- `score_match(workload, db)` → compatibility score
- `recommend_top_n(n)` → ranked list
- `decision_report()` → markdown output
- test برای various workloads.
