# تمرین‌ها — جلسهٔ ۱۶۲

## آسان
1. `SecurityLogger` را برای `log_rate_limit` (prevent log flooding) هم اضافه کنید.
2. `ThreatDetector` را برای `detect_impossible_travel` (login از دو مکان دور در زمان کم) بنویسید.

## متوسط
3. `IncidentPlaybook` برای step-by-step response procedures (برای هر severity) بنویسید.
4. `LogAggregator` برای parse و aggregate logs از multiple sources (file, Redis, syslog) اضافه کنید.

## سخت
5. `SIEMConnector` برای send alerts به Slack/PagerDuty webhook پیاده کنید.
6. `ComplianceReporter` برای generate compliance reports (PCI-DSS, HIPAA log requirements) بنویسید.
