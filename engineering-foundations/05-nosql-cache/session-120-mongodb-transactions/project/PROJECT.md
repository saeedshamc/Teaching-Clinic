# پروژه: Distributed Transaction Simulator

## spec
یک transaction simulator بسازید:
- `TransactionLog` — append-only log
- `SnapshotIsolation` — MVCC simulation
- `DeadlockDetector` — cycle detection در wait-for graph
- `TwoPhaseCommit` — prepare/commit phases
- `ReplicaSet` — election + failover
- test برای consistency scenarios.
