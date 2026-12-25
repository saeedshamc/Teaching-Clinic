"""Parse `du -sh` output and rank directories by size."""
import re, sys
from dataclasses import dataclass

UNITS = {'K': 1024, 'M': 1024**2, 'G': 1024**3, 'T': 1024**4}
LINE = re.compile(r'^\s*(?P<size>[\d.]+)(?P<unit>[KMGT]?)\s+(?P<path>.+)$')

def to_bytes(size: float, unit: str) -> int:
    return int(size * UNITS.get(unit or 'K', 1))

@dataclass
class Entry:
    path: str
    bytes: int
    human: str

def parse_du(text):
    out = []
    for line in text.splitlines():
        m = LINE.match(line)
        if m:
            size, unit, path = m.group('size'), m.group('unit'), m.group('path').strip()
            out.append(Entry(path, to_bytes(float(size), unit), f"{size}{unit}"))
    return out

def top(text, n=10):
    return sorted(parse_du(text), key=lambda e: e.bytes, reverse=True)[:n]

if __name__ == '__main__':
    data = sys.stdin.read()
    for e in top(data, 10):
        print(f"{e.human:>8}  {e.path}")
