"""Audit nginx TLS config for best practices."""
import re, sys

def audit(path):
    text = open(path).read()
    checks = []
    checks.append(('TLSv1.3 enabled', 'TLSv1.3' in text))
    checks.append(('TLSv1.2 enabled', 'TLSv1.2' in text))
    checks.append(('TLSv1.0/1.1 disabled', 'TLSv1.0' not in text and 'TLSv1.1' not in text))
    checks.append(('ssl_prefer_server_ciphers off', 'ssl_prefer_server_ciphers off' in text))
    checks.append(('session tickets off', 'ssl_session_tickets off' in text))
    checks.append(('OCSP stapling on', 'ssl_stapling on' in text))
    checks.append(('HSTS header', 'Strict-Transport-Security' in text))
    checks.append(('HTTP→HTTPS redirect', re.search(r'return 301 https://', text) is not None))
    checks.append(('ECDHE ciphers only', 'ECDHE' in text and 'RC4' not in text and 'DES' not in text))
    return checks

if __name__ == '__main__':
    for name, ok in audit(sys.argv[1]):
        print(f"[{'PASS' if ok else 'WARN'}] {name}")
