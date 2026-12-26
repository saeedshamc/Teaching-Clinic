import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from perf_check import slowest

def test_slowest():
    runs=[{'name':'a','duration_sec':10},{'name':'b','duration_sec':50},{'name':'c','duration_sec':30}]
    assert slowest(runs,2)[0]['name']=='b'
    assert len(slowest(runs,2))==2
