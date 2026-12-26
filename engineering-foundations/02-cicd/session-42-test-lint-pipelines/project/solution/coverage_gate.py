"""Coverage gate — fail if coverage below threshold."""
import json, sys

def check(summary_path, threshold):
    with open(summary_path) as f:
        data = json.load(f)
    total = data.get('total', {})
    lines = total.get('lines', {}).get('pct', 0)
    ok = lines >= threshold
    print(f"coverage: {lines}% (threshold {threshold}%) → {'PASS' if ok else 'FAIL'}")
    return ok

if __name__ == '__main__':
    path = sys.argv[1] if len(sys.argv) > 1 else 'coverage-summary.json'
    thr = float(sys.argv[2]) if len(sys.argv) > 2 else 80
    sys.exit(0 if check(path, thr) else 1)
