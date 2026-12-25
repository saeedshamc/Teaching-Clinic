import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from diskreport import parse_du, top, to_bytes

SAMPLE = """\
4.0K\t./small
1.5M\t./medium
2.0G\t./big
100K\t/tmp/x
"""

def test_parse():
    e = parse_du(SAMPLE)
    assert len(e) == 4
    paths = {x.path for x in e}
    assert './big' in paths

def test_bytes_conversion():
    assert to_bytes(1, 'G') == 1024**3
    assert to_bytes(512, 'M') == 512*1024**2
    assert to_bytes(4, 'K') == 4096

def test_top_ranking():
    t = top(SAMPLE, 2)
    assert t[0].path == './big'
    assert t[1].path == './medium'

def test_no_match_lines_skipped():
    e = parse_du("total 123\nnot a du line\n5M\t./ok")
    assert len(e) == 1 and e[0].path == './ok'
