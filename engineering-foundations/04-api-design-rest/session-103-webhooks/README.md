# جلسهٔ ۱۰۳ — Webhooks

## اهداف یادگیری
- Webhook چیست و چه زمانی استفاده شود
- Webhook subscription model
- Event types و filtering
- Signature verification (HMAC)
- Retry logic برای delivery
- Security considerations

## پیش‌نیازها
- session-102 (long-running operations)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — Webhook چیست؟

**Push notification** — server وقتی event اتفاق افتاد، به URL مشتری POST می‌کند.

```
Without webhook:  client polls GET /status every 5s
With webhook:     server pushes POST /webhook when ready
```

**Use cases:**
- Payment status updates
- Report generation complete
- File processing done
- Third-party integrations (Stripe, GitHub)

## مبحث ۲ — Webhook Flow

```
1. Client: POST /webhooks/subscriptions {url, events, secret}
2. Server: stores subscription
3. Event happens: payment.received
4. Server: POST to client URL with signature
5. Client: verifies signature, processes event
6. Server: retries on failure
```

## مبحث ۳ — Signature Verification

```python
# Sender (server)
signature = hmac.new(secret, body, sha256).hexdigest()
headers["X-Webhook-Signature"] = f"sha256={signature}"

# Receiver (client)
expected = hmac.new(secret, body, sha256).hexdigest()
assert hmac.compare_digest(f"sha256={expected}", received_signature)
```

## مبحث ۴ — کد

`src/webhooks.py`:

- `EventType` enum — patient.created, payment.received, etc.
- `WebhookSubscription` — url, events, secret
- `WebhookDelivery` — payload, status, attempts
- `WebhookManager` — subscribe, unsubscribe, emit, retry, verify_signature
- `RETRY_DELAYS` — exponential backoff

`src/test_webhooks.py` — ۵ تست.

## مبحث ۵ — Security

| Threat | Defense |
|---|---|
| Spoofed webhook | HMAC signature verification |
| Replay attack | timestamp + nonce check |
| SSRF | validate URL (no internal IPs) |
| Secret leak | HTTPS only, rotate secrets |
| DoS | rate limit webhook endpoints |

## کد
- Webhook manager + tests — پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Client نمی‌تواند verify کند | no signature | HMAC-SHA256 |
| Duplicate events | retry + no idempotency | delivery ID + client dedup |
| Webhook endpoint down | no retry | exponential backoff |
| Secret در URL | `?secret=xxx` | header-based auth |

## بهترین Practices
- [ ] HMAC signature برای هر delivery
- [ ] HTTPS only
- [ ] retry با exponential backoff
- [ ] delivery ID برای idempotency
- [ ] event type filtering
- [ ] secret rotation
- [ ] webhook logs برای debugging

## جمع‌بندی

Webhooks را پیاده کردید.

**جلسهٔ بعدی:** session-104 — OpenAPI Design-First

## لینک‌های مرتبط
- session-102 — long-running operations
- session-104 — OpenAPI
- session-114 — webhooks در production
