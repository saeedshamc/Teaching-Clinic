# تمرین‌ها — جلسهٔ ۱۳۱

## آسان
1. `ReplicationTopology` را برای `remove_node` و `rebalance` هم اضافه کنید.
2. `cluster_slot` را برای real CRC16 (نه Python hash) پیاده کنید.

## متوسط
3. `SentinelSimulator` بسازید — quorum-based failover detection.
4. `ReplicationLagMonitor` برای track lag بین master و replicas بنویسید.

## سخت
5. `ClusterResharder` پیاده کنید — move slots between masters.
6. `ConsistencyChecker` برای verify master/replica data divergence بنویسید.
