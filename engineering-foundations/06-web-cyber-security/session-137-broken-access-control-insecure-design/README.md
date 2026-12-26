# جلسهٔ ۱۳۷ — Broken Access Control & Insecure Design

## اهداف یادگیری
- A01: Broken Access Control — IDOR, missing authz
- Object-level vs function-level authorization
- RBAC permissions
- A04: Insecure Design — threat modeling در عمل
- Fail-secure defaults
- Principle of least privilege

## پیش‌نیازها
- session-135 (STRIDE)، 136 (OWASP overview)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — Broken Access Control

```
#1 vulnerability in OWASP Top 10 — most common
User A can access User B's data → IDOR (Insecure Direct Object Reference)
```

**Types:**
- **Vertical**: user → admin functions
- **Horizontal**: user A → user B's data (IDOR)
- **Function-level**: missing auth on endpoint

## مبحث ۲ — Bad vs Good

```python
# BAD: trust client-provided ID
@app.route('/api/patients/<id>')
def get_patient(id):
    return Patient.objects.get(id=id)  # anyone can access anyone

# GOOD: check ownership + permission
@app.route('/api/patients/<id>')
def get_patient(id):
    patient = Patient.objects.get(id=id)
    if patient.user_id != request.user.id and not request.user.is_admin:
        return 403
    return patient
```

## مبحث ۳ — RBAC

```
Role → Permissions → Resources
Admin: * (all)
Doctor: patients:read, patients:write, records:*
Patient: patients:read:self, appointments:*
Guest: public:read
```

## مبحث ۴ — کد

`src/access_control.py`:
- `Role` enum + `ROLE_PERMISSIONS`
- `User.can()` — permission check
- `AccessController` — object-level auth
- `require_permission` / `require_object_access` decorators
- `detect_insecure_patterns()` — design flaw detector

`src/test_access_control.py` — ۷ تست.

## مبحث ۵ — Insecure Design (A04)

| Pattern | Risk | Fix |
|---|---|---|
| Client-side auth | bypass trivially | server-side checks |
| No rate limit | brute force | throttling |
| Predictable IDs | enumeration | UUIDs + authz |
| Implicit trust | spoofing | verify everything |
| No audit log | repudiation | logging |

## مبحث 6 — Pitfalls

| Pitfall | Fix |
|---|---|
| Auth only at login | check per-request |
| Trust client data | validate server-side |
| Admin = all access | least privilege |
| No object-level checks | ownership verification |
| Missing deny-by-default | explicit allow only |

## کد
- RBAC + object auth + insecure pattern detection — پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| IDOR | no ownership check | object-level authz |
| Privilege escalation | role check missing | RBAC enforcement |
| Auth bypass | client-side checks | server-side only |
| Enumeration | sequential IDs | UUIDs + rate limit |

## بهترین Practices
- [ ] Deny by default
- [ ] Check authz on every request
- [ ] Object-level ownership checks
- [ ] Server-side permission enforcement
- [ ] Least privilege principle
- [ ] Audit log for access decisions
- [ ] Regular access control review

## جمع‌بندی

Access control و insecure design را آموختید.

**جلسهٔ بعدی:** session-138 — Cryptographic Failures

## لینک‌های مرتبط
- session-135 — STRIDE (EoP, Spoofing)
- session-136 — OWASP overview
- session-150 — password hashing (فاز ۹)
- session-152 — JWT security (فاز ۹)
