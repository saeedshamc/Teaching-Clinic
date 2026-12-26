"""Scan workflow/yaml files for hardcoded secrets."""
import re, sys

PATTERNS = [
    (re.compile(r'(?i)(password|passwd|secret|token|api[_-]?key)\s*[:=]\s*["\']?[A-Za-z0-9_\-]{16,}'), 'possible hardcoded secret'),
    (re.compile(r'AKIA[0-9A-Z]{16}'), 'AWS access key'),
    (re.compile(r'ghp_[A-Za-z0-9]{36}'), 'GitHub PAT'),
    (re.compile(r'sk-[A-Za-z0-9]{20,}'), 'OpenAI-style key'),
]

def scan(path):
    issues = []
    for i, line in enumerate(open(path, encoding='utf-8', errors='replace'), 1):
        if '${{' in line:  # expressions are fine
            continue
        for pat, msg in PATTERNS:
            if pat.search(line):
                issues.append(f'{path}:{i}: {msg}')
    return issues

if __name__ == '__main__':
    bad = False
    for p in sys.argv[1:]:
        for i in scan(p): print(i); bad = True
    print('scan done')
    sys.exit(1 if bad else 0)
