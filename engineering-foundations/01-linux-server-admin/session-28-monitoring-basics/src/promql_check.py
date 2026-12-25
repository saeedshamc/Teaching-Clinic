"""Validate common PromQL expressions (syntax sanity, not full parser)."""
import re, sys

def check(expr):
    issues = []
    if not expr.strip():
        issues.append('empty expression')
    if re.search(r'\[\s*\d+[smhdwy]?\s*\]', expr) is None and 'rate(' in expr:
        issues.append('rate() without time range [5m]')
    if 'histogram_quantile' in expr and not re.search(r'le=|_bucket', expr):
        issues.append('histogram_quantile without _bucket metric')
    if expr.count('(') != expr.count(')'):
        issues.append('unbalanced parentheses')
    if re.search(r'\s{2,}', expr):
        issues.append('double spaces — PromQL tolerant but inconsistent')
    return issues

if __name__ == '__main__':
    for line in sys.stdin:
        expr = line.strip()
        if not expr or expr.startswith('#'):
            continue
        for i in check(expr):
            print(f"WARN: {expr[:60]}... → {i}")
    print('promql check done')
