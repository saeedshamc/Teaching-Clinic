import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from promql_check import check

def test_valid_rate():
    assert check('rate(http_requests_total[5m])') == []

def test_rate_without_range_warns():
    issues = check('rate(http_requests_total)')
    assert any('time range' in i for i in issues)

def test_histogram_quantile_needs_bucket():
    issues = check('histogram_quantile(0.95, rate(http_duration_sum[5m]))')
    assert any('_bucket' in i for i in issues)

def test_unbalanced_parens():
    issues = check('rate(http_requests_total[5m]')
    assert any('parentheses' in i for i in issues)
