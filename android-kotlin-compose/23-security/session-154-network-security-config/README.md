# جلسه ۱۵۴ — Network Security Config

## اهداف یادگیری

- `network_security_config.xml` برای کنترل ترافیک شبکه.
- `cleartextTrafficPermitted` برای HTTP.
- `trust-anchors` برای CA certificates.
- `domain-config` برای domain-specific rules.
- Certificate pinning با `pin-set`.
- `debug-overrides` برای development.

## پیش‌نیازها

- آشنایی با AndroidManifest.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — چرا؟

بدون config، اپ ممکن است HTTP cleartext یا user-added CA را trust کند — هر دو ریسک امنیتی‌اند.

---

## بخش ۲ — Setup

`res/xml/network_security_config.xml`:

```xml
<network-security-config>
    <base-config cleartextTrafficPermitted="false">
        <trust-anchors>
            <certificates src="system" />
        </trust-anchors>
    </base-config>
</network-security-config>
```

Manifest:

```xml
<application android:networkSecurityConfig="@xml/network_security_config">
```

---

## بخش ۳ — Cleartext برای Local Dev

```xml
<domain-config cleartextTrafficPermitted="true">
    <domain includeSubdomains="true">localhost</domain>
    <domain includeSubdomains="true">10.0.2.2</domain>
</domain-config>
```

`10.0.2.2` = host machine از دید emulator.

---

## بخش ۴ — Certificate Pinning

```xml
<domain-config>
    <domain includeSubdomains="true">api.example.com</domain>
    <pin-set expiration="2026-01-01">
        <pin digest="SHA-256">PRIMARY_PIN_HASH</pin>
        <pin digest="SHA-256">BACKUP_PIN_HASH</pin>
    </pin-set>
</domain-config>
```

> همیشه حداقل دو pin بگذارید — یکی primary، یکی backup برای rotation.

---

## بخش ۵ — Debug Overrides

```xml
<debug-overrides>
    <trust-anchors>
        <certificates src="system" />
        <certificates src="user" />
    </trust-anchors>
</debug-overrides>
```

فقط در debug build — user CA (مثل Charles Proxy) trust می‌شود.

---

## بخش ۶ — Common Mistakes

| اشتباه | درست |
|---|---|
| `cleartextTrafficPermitted="true"` برای همه | فقط domainهای لازم |
| `certificates src="user"` در release | فقط `system` در release |
| بدون backup pin | حداقل دو pin |
| pin بدون expiration | `expiration` بگذارید |
| فراموش کردن Manifest | `android:networkSecurityConfig` لازم است |

---

## جمع‌بندی

در این جلسه Network Security Config را یاد گرفتید.

**جلسهٔ بعد:** `23-security/session-155-secure-coding-owasp/` — Secure Coding و OWASP
