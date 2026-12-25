import sys, os, textwrap
sys.path.insert(0, os.path.dirname(__file__))
from nginx_lint import lint

def test_sample_config(tmp_path):
    src = open(os.path.join(os.path.dirname(__file__), 'nginx-lab.conf')).read()
    p = tmp_path/'nginx.conf'; p.write_text(src)
    issues = lint(str(p))
    assert not any('proxy_pass URI mismatch' in i for i in issues)
    assert not any('autoindex' in i for i in issues)

def test_missing_host_header(tmp_path):
    p = tmp_path/'bad.conf'
    p.write_text('''
server {
    listen 80;
    location /api/ { proxy_pass http://backend/; }
}
''')
    issues = lint(str(p))
    assert any('Host header' in i for i in issues)

def test_autoindex_warns(tmp_path):
    p = tmp_path/'ai.conf'
    p.write_text('''
server {
    listen 80;
    location / { root /var/www; autoindex on; }
}
''')
    issues = lint(str(p))
    assert any('autoindex' in i for i in issues)
