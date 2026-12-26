# جلسهٔ ۱۴۸ — SSRF Defenses (Deep Dive)

## اهداف یادگیری
- SSRF attack vectors
- DNS rebinding attacks
- Redirect chain validation
- IP range blocking
- Cloud metadata protection
- Egress filtering

## پیش‌نیازها
- session-142 (SSRF basics)، 147 (CSRF)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — SSRF Vectors

```
User-controlled URL → server fetches → internal services exposed
Vectors: URL params, webhooks, image proxies, PDF generators, imports
```

## مبحث ۲ — Attack Scenarios

| Target | Impact |
|---|---|
| `localhost:6379` | Redis access |
| `169.254.169.254` | Cloud metadata → credentials |
| `192.168.x.x` | Internal services |
| `file:///etc/passwd` | Local file read |
| Redirect chain | Bypass initial validation |

## مبحث ۳ — Defense Layers

```
1. URL whitelist (domain-based)
2. IP blocking (private ranges)
3. Scheme restriction (http/https only)
4. DNS resolution check (rebinding protection)
5. Redirect validation (each hop)
6. Egress firewall (network-level)
7. Rate limiting + logging
```

## مبحث ۴ — DNS Rebinding

```
Attacker DNS returns public IP first, private IP second
→ validation passes → actual request hits internal IP
Fix: resolve once, use resolved IP for connection
```

## مبحث ۵ — کد

`src/ssrf_protector.py`:
- `AdvancedSSRFProtector` — comprehensive URL validation
- IP range blocking (private, loopback, link-local, IPv6)
- Metadata endpoint blocking
- DNS resolution + rebinding protection
- Redirect chain validation
- `detect_ssrf_vectors()` — code scanner
- `generate_ssrf_rules()` — WAF rules

`src/test_ssrf.py` — ۱۰ تست (با injectable resolver).

## مبحث ۶ — Pitfalls

| Pitfall | Fix |
|---|---|
| Only check hostname | resolve + check IP |
| Trust redirects | validate each hop |
| IPv6 bypass | block IPv6 private ranges |
| DNS rebinding | resolve once, pin IP |
| Decimal/octal IP | normalize before check |
| URL encoding tricks | decode before validation |

## کد
- Advanced protector + DNS check + redirect validation + tests — پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Cloud credential theft | metadata endpoint | block 169.254.* |
| Internal service access | private IP fetch | IP range blocking |
| Validation bypass | redirect to internal | check redirect chain |
| DNS rebinding | TOCTOU | resolve + pin IP |

## بهترین Practices
- [ ] Domain whitelist for outbound requests
- [ ] Block all private IP ranges
- [ ] Validate redirect targets
- [ ] Resolve DNS once, use IP
- [ ] Egress firewall rules
- [ ] Rate limit outbound requests
- [ ] Log all outbound requests
- [ ] Network segmentation

## جمع‌بندی

SSRF defenses را عمیقاً آموختید.

**جلسهٔ بعدی:** session-149 — File Upload Security (پایان فاز ۸)

## لینک‌های مرتبط
- session-142 — SSRF basics
- session-147 — CSRF
- session-139 — injection
- session-161 — supply chain (فاز ۹)
