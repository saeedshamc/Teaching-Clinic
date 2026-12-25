import sys, os, textwrap
sys.path.insert(0, os.path.dirname(__file__))
from nginx_advanced_lint import lint

def test_sample_config():
    p = os.path.join(os.path.dirname(__file__), 'nginx-advanced.conf')
    issues = lint(p)
    assert not any('rate limiting' in i for i in issues)
    assert not any('keepalive' in i for i in issues)

def test_missing_rate_limit_warns(tmp_path):
    p = tmp_path/'x.conf'
    p.write_text('server { listen 80; location / { proxy_pass http://b/; } }')
    issues = lint(str(p))
    assert any('rate limiting' in i for i in issues)

def test_gzip_without_types(tmp_path):
    p = tmp_path/'g.conf'
    p.write_text('http { gzip on; }')
    issues = lint(str(p))
    assert any('gzip_types' in i for i in issues)
