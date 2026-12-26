# جلسهٔ ۱۳۹ — Injection (SQL / NoSQL / Command)

## اهداف یادگیری
- A03: Injection —_sql, nosql, command, code
- SQL injection mechanics
- Command injection via shell
- NoSQL injection ($where, $regex)
- Prevention: parameterized queries
- Intentionally vulnerable app برای تست

## پیش‌نیازها
- session-136 (OWASP overview)، SQL basics

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — Injection چیست؟

```
User input → directly into command/query → attacker controls execution
Root cause: trusting user input without validation/parameterization
```

## مبحث ۲ — SQL Injection

```python
# BAD: string concatenation
query = f"SELECT * FROM users WHERE name = '{name}'"
# Attack: name = "' OR '1'='1" → returns all users

# GOOD: parameterized query
cursor.execute("SELECT * FROM users WHERE name = %s", (name,))
# Attack input treated as literal string, not SQL
```

## مبحث ۳ — Command Injection

```python
# BAD: shell=True with user input
subprocess.run(f"ping {host}", shell=True)
# Attack: host = "localhost; rm -rf /"

# GOOD: no shell, list args
subprocess.run(["ping", "-c", "1", host])  # host is single arg
```

## مبحث ۴ — NoSQL Injection

```python
# BAD: user input in query operator
db.users.find({"$where": user_input})
db.users.find({"name": {"$regex": user_regex}})

# GOOD: validate + whitelist operators
db.users.find({"name": sanitize(user_input)})
```

## مبحث ۵ — کد

`src/injection_lab.py`:
- `detect_sql_injection_patterns()` — regex-based detection
- `detect_command_injection_patterns()` — shell/eval detection
- `detect_nosql_injection_patterns()` — MongoDB operators
- `sanitize_input()` — input cleaning
- `validate_identifier()` — whitelist validation
- `safe_like_pattern()` — LIKE wildcard escaping

`vuln_app/app.py` — intentionally vulnerable Flask app (local testing only).

`src/test_injection.py` — ۷ تست.

## مبحث ۶ — Prevention

| Layer | Technique |
|---|---|
| **Primary** | Parameterized queries / prepared statements |
| **Secondary** | Input validation (whitelist) |
| **Defense** | Least privilege DB user |
| **Monitor** | WAF rules for SQLi patterns |

## کد
- Detection + prevention + vuln app + tests — پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| SQLi | string concatenation | parameterized queries |
| Cmd injection | shell=True + user input | list args, no shell |
| NoSQLi | user input in operators | validate operators |
| Code injection | eval/exec on input | never eval user input |

## بهترین Practices
- [ ] Parameterized queries ALWAYS
- [ ] Never concatenate user input into queries
- [ ] subprocess without shell=True
- [ ] Whitelist validation for identifiers
- [ ] Escape LIKE wildcards
- [ ] Least privilege DB accounts
- [ ] WAF as additional layer
- [ ] Test with vuln app before production

## جمع‌بندی

Injection attacks را آموختید.

**جلسهٔ بعدی:** session-140 — Security Misconfiguration & Vulnerable Components

## لینک‌های مرتبط
- session-136 — OWASP overview (A03)
- session-139 — XSS (فاز ۸ بعدی)
- session-161 — supply chain security (فاز ۹)
- session-162 — security testing (فاز ۹)
