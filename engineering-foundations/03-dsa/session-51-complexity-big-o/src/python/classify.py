"""Classify empirical time complexity from (n, ops) measurements."""
import math

def _ratio(counts, f):
    """ops(n) / f(n) — if roughly constant, ops ~ f(n)."""
    vals = []
    for n, ops in counts:
        d = f(n)
        if d == 0: continue
        vals.append(ops / d)
    if not vals: return float('inf')
    return max(vals) / max(min(vals), 1e-9)

def classify(counts):
    """counts: sorted list of (n, ops). Returns complexity label."""
    counts = sorted(counts)
    n_max = counts[-1][0]
    candidates = {
        'O(1)': lambda n: 1,
        'O(log n)': lambda n: max(1, math.log2(n)),
        'O(n)': lambda n: n,
        'O(n log n)': lambda n: n * max(1, math.log2(n)),
        'O(n^2)': lambda n: n * n,
        'O(2^n)': lambda n: 2 ** min(n, 30),
    }
    best, best_score = None, float('inf')
    for name, f in candidates.items():
        r = _ratio(counts, f)
        # pick the candidate whose ratio is most constant (close to 1 spread)
        score = r if r != float('inf') else float('inf')
        if score < best_score:
            best, best_score = name, score
    return best
