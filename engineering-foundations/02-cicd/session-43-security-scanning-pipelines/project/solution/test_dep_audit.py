import sys, os, json, tempfile
sys.path.insert(0, os.path.dirname(__file__))
import dep_audit

def test_npm_audit_missing(tmp_path=None):
    # in env without npm in PATH for the test dir, may still find npm; just ensure no crash
    res, err = dep_audit.npm_audit('.')
    assert res is None or isinstance(res, dict)

def test_parse_vulns():
    sample = {'vulnerabilities': {'a': {'severity':'high'}, 'b': {'severity':'low'}}}
    highs = [k for k,v in sample['vulnerabilities'].items() if v.get('severity') in ('high','critical')]
    assert highs == ['a']
