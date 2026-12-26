# جلسهٔ ۱۱۴ — API Ecosystem & Operations

## اهداف یادگیری
- Protocol selection: REST vs GraphQL vs gRPC vs WebSocket vs SSE
- API Gateway pattern
- Observability: metrics, tracing, logging
- Deprecation و backward compatibility
- API ecosystem overview

## پیش‌نیازها
- همهٔ sessions ۹۱–۱۱۳

## مدت پیشنهادی: ۸۰ دقیقه

## مبحث ۱ — Protocol Selection

| Protocol | Style | Data | Best for | Complexity |
|---|---|---|---|---|
| REST | request-response | JSON | CRUD APIs | low |
| GraphQL | query language | JSON | flexible clients, BFF | medium |
| gRPC | RPC | Protobuf | microservices, high perf | high |
| WebSocket | bidirectional | any | real-time chat/games | high |
| SSE | server-push | text/event-stream | notifications, feeds | medium |

## مبحث ۲ — کد

`src/ecosystem.py`:

- `Protocol` enum + `PROTOCOL_PROFILES` + `recommend_protocol()`
- `SimpleGraphQL` — nested query resolver (شبیه‌سازی GraphQL)
- `SSEEvent` + `format_sse()` + `SSEBroadcaster`
- `APIGateway` — routing + auth + rate limiting
- `MetricsCollector` — request duration, count, error rate

`src/test_ecosystem.py` — ۶ تست.

## مبحث ۳ — API Gateway

```
Client → API Gateway → Services
         ├── Routing (/api/v1/patients → patients-svc)
         ├── Auth (JWT validation)
         ├── Rate limiting
         ├── Logging/metrics
         └── Load balancing
```

**Tools:** Kong, Apigee, AWS API Gateway, Envoy, Nginx.

## مبحث ۴ — Observability

```
Metrics:  Prometheus + Grafana (latency, error rate, throughput)
Tracing:  OpenTelemetry + Jaeger (request flow across services)
Logging:  structured JSON logs (request_id, user_id, duration)
```

## مبحث ۵ — Deprecation Strategy

```
1. Announce (changelog, docs, email)
2. Deprecation headers (Sunset, Link)
3. Grace period (۳-۶ ماه)
4. Monitor usage
5. Remove when ~0
```

## کد
- Protocol comparison + GraphQL + SSE + Gateway + Metrics + tests — پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Gateway bottleneck | single point | horizontal scaling + health checks |
| Protocol confusion | wrong choice | use case analysis first |
| No observability | blind in prod | metrics + tracing + logs |
| Breaking changes | no deprecation policy | version + sunset headers |

## بهترین Practices
- [ ] REST برای most public APIs
- [ ] GraphQL برای flexible clients
- [ ] gRPC برای internal microservices
- [ ] SSE برای simple server-push
- [ ] WebSocket برای bidirectional real-time
- [ ] API Gateway برای cross-cutting concerns
- [ ] observability trio: metrics + traces + logs
- [ ] deprecation policy مستند

## جمع‌بندی

API ecosystem را مرور کردید — فاز ۶ کامل شد.

**فاز بعدی:** فاز ۷ — NoSQL & Cache (MongoDB + Redis)

## لینک‌های مرتبط
- همهٔ sessions ۹۱–۱۱۳
- فاز ۷ — NoSQL & Cache
- فاز ۸ — Web Security
