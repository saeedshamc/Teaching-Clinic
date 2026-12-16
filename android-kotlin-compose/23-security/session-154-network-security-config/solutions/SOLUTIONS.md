# راه‌حل تمرین‌های جلسه ۱۵۴

## آسان

```xml
<!-- res/xml/network_security_config.xml -->
<network-security-config>
    <base-config cleartextTrafficPermitted="false" />
</network-security-config>
```

```xml
<!-- AndroidManifest.xml -->
<application android:networkSecurityConfig="@xml/network_security_config">
```

## متوسط

```xml
<domain-config cleartextTrafficPermitted="true">
    <domain includeSubdomains="true">10.0.2.2</domain>
</domain-config>
```

## سخت

```xml
<pin-set expiration="2026-01-01">
    <pin digest="SHA-256">YOUR_PIN_HASH</pin>
</pin-set>
```
