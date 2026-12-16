<?xml version="1.0" encoding="utf-8"?>
<!-- Network Security Config: controls cleartext traffic and trusted CAs.
     Place in res/xml/network_security_config.xml and reference in Manifest. -->
<network-security-config>
    <!-- Block cleartext HTTP by default -->
    <base-config cleartextTrafficPermitted="false">
        <trust-anchors>
            <!-- System CAs only — user-added CAs are NOT trusted -->
            <certificates src="system" />
        </trust-anchors>
    </base-config>

    <!-- Debug builds may use cleartext for local development -->
    <debug-overrides>
        <trust-anchors>
            <certificates src="system" />
            <certificates src="user" />
        </trust-anchors>
    </debug-overrides>

    <!-- Allow cleartext only for specific domains (e.g. local dev server) -->
    <domain-config cleartextTrafficPermitted="true">
        <domain includeSubdomains="true">localhost</domain>
        <domain includeSubdomains="true">10.0.2.2</domain> <!-- emulator host -->
    </domain-config>

    <!-- Pin certificates for sensitive domains -->
    <domain-config>
        <domain includeSubdomains="true">api.example.com</domain>
        <pin-set expiration="2026-01-01">
            <pin digest="SHA-256">AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=</pin>
            <pin digest="SHA-256">BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB=</pin>
        </pin-set>
    </domain-config>
</network-security-config>
