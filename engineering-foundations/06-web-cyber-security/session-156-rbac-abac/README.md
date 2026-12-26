# جلسهٔ ۱۵۶ — RBAC & ABAC

## اهداف یادگیری
- RBAC (Role-Based Access Control)
- ABAC (Attribute-Based Access Control)
- Hybrid authorization
- Policy evaluation
- Permission inheritance
- Authorization best practices

## پیش‌نیازها
- session-137 (access control)، 155 (OAuth)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — RBAC

```
User → Roles → Permissions → Resources
Simple, scalable, but coarse-grained
```

**Example:**
- Doctor: patients:read, records:write
- Nurse: patients:read, vitals:write
- Patient: patients:read:self

## مبحث ۲ — ABAC

```
User attributes + Resource attributes + Action → Policy → Allow/Deny
Fine-grained, flexible, but complex
```

**Example:**
- Doctor + same department + confidential → allow
- Non-admin + restricted → deny

## مبحث ۳ — Comparison

| Aspect | RBAC | ABAC |
|---|---|---|
| Granularity | Coarse | Fine |
| Complexity | Low | High |
| Scalability | Good | Moderate |
| Flexibility | Limited | High |
| Performance | Fast | Slower (policy eval) |

## مبحث ۴ — کد

`src/authz_lab.py`:
- `RBACEngine` — role assignment + permission check
- `ABACEngine` — policy-based evaluation
- `HybridAuthZ` — RBAC + ABAC combination
- `User`, `Resource`, `Action` — models
- `detect_authz_issues()` — code scanner

`src/test_authz.py` — ۵ تست.

## مبحث ۵ — Policy Examples

```python
# ABAC: Doctor can access confidential records in own department
{"user.role": "doctor", "user.department": "cardiology",
 "resource.sensitivity": "confidential"}

# ABAC: Deny restricted resources for non-admins
{"resource.sensitivity": "restricted", "user.role": lambda r: r != "admin"}
```

## مبحث ۶ — Pitfalls

| Pitfall | Fix |
|---|---|
| RBAC too coarse | add ABAC for fine control |
| ABAC too complex | start with RBAC, add ABAC where needed |
| No default deny | deny by default |
| Policy conflicts | deny overrides allow |
| No audit | log all authz decisions |

## کد
- RBAC + ABAC + hybrid + tests — پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Privilege escalation | missing checks | RBAC enforcement |
| Data leakage | no object-level auth | ABAC ownership |
| Over-permission | broad roles | least privilege |
| Policy bypass | wrong evaluation order | deny-first |

## بهترین Practices
- [ ] RBAC for coarse control
- [ ] ABAC for fine-grained rules
- [ ] Deny by default
- [ ] Policy testing
- [ ] Audit authorization decisions
- [ ] Regular permission review
- [ ] Principle of least privilege

## جمع‌بندی

RBAC و ABAC را آموختید.

**جلسهٔ بعدی:** session-157 — API Keys, Scopes & Abuse Prevention

## لینک‌های مرتبط
- session-137 — access control basics
- session-155 — OAuth scopes
- session-143 — API security
- session-162 — security logging
