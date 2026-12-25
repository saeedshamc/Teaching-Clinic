"""Audit an nftables.conf for common security posture."""
import sys, re

def audit(path):
    text = open(path).read()
    checks = []
    checks.append(('has flush ruleset', 'flush ruleset' in text))
    checks.append(('input policy drop', re.search(r'chain input[^}]*policy drop', text, re.S) is not None))
    checks.append(('forward policy drop', re.search(r'chain forward[^}]*policy drop', text, re.S) is not None))
    checks.append(('established/related accept', 'ct state established' in text or 'ct state established,related' in text))
    checks.append(('loopback accept', re.search(r'iif "lo" accept', text) is not None))
    checks.append(('SSH rate limited', 'limit rate' in text and 'dport 22' in text))
    checks.append(('counter on drop', 'counter drop' in text))
    checks.append(('no policy accept on input', 'policy accept' not in re.search(r'chain input[^}]*policy (\w+)', text).group(0) if re.search(r'chain input[^}]*policy (\w+)', text, re.S) else False))
    return checks

if __name__ == '__main__':
    for name, ok in audit(sys.argv[1]):
        print(f"[{'PASS' if ok else 'WARN'}] {name}")
