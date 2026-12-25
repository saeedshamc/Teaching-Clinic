import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from pcap_summary import parse, summary

SAMPLE = open(os.path.join(os.path.dirname(__file__), 'tcpdump-sample.txt')).read()

def test_parse_count():
    pkts = parse(SAMPLE)
    assert len(pkts) == 8
    assert pkts[0]['src'] == '192.168.1.10'
    assert pkts[0]['dport'] == 443

def test_summary_totals():
    s = summary(SAMPLE)
    assert s['total'] == 8
    assert s['unique_pairs'] >= 3

def test_top_dport():
    s = summary(SAMPLE)
    assert s['top_dports'][0][0] == 443   # most common dest port

def test_dns_packets():
    pkts = parse(SAMPLE)
    dns = [p for p in pkts if p['dport'] == 53 or p['sport'] == 53]
    assert len(dns) == 2
