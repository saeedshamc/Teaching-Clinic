"""Summarize tcpdump text output: top talkers, ports, protocols."""
import re, sys
from collections import Counter

PKT = re.compile(r'^(?P<ts>\S+)\s+IP\s+(?P<src>\S+)\.(?P<sport>\d+)\s+>\s+(?P<dst>\S+)\.(?P<dport>\d+):')

def parse(text):
    pkts = []
    for line in text.splitlines():
        m = PKT.match(line.strip())
        if m:
            d = m.groupdict()
            pkts.append({
                'ts': d['ts'], 'src': d['src'], 'sport': int(d['sport']),
                'dst': d['dst'], 'dport': int(d['dport']),
            })
    return pkts

def summary(text):
    pkts = parse(text)
    return {
        'total': len(pkts),
        'top_sources': Counter(p['src'] for p in pkts).most_common(5),
        'top_dests': Counter(p['dst'] for p in pkts).most_common(5),
        'top_dports': Counter(p['dport'] for p in pkts).most_common(10),
        'unique_pairs': len({(p['src'], p['dst']) for p in pkts}),
    }

if __name__ == '__main__':
    s = summary(sys.stdin.read())
    print(f"total packets: {s['total']}")
    print(f"unique src→dst pairs: {s['unique_pairs']}")
    print("top dest ports:", s['top_dports'])
    print("top sources:", s['top_sources'])
