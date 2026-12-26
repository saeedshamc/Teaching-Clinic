"""Analyze pipeline run durations — find slow stages."""
import json, sys

def slowest(runs, n=5):
    """runs: list of {name, duration_sec}"""
    return sorted(runs, key=lambda r: r['duration_sec'], reverse=True)[:n]

if __name__ == '__main__':
    data = json.load(open(sys.argv[1])) if len(sys.argv)>1 else [
        {'name':'lint','duration_sec':30},
        {'name':'unit','duration_sec':300},
        {'name':'e2e','duration_sec':600},
        {'name':'build','duration_sec':120},
    ]
    for r in slowest(data):
        print(f"{r['name']}: {r['duration_sec']}s")
