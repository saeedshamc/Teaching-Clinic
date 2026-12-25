import sys, os, tempfile
sys.path.insert(0, os.path.dirname(__file__))
from secret_scan import scan

def w(content):
    f = tempfile.NamedTemporaryFile('w', suffix='.yml', delete=False)
    f.write(content); f.close(); return f.name

def test_clean():
    p = w('env:\n  KEY: "${{ secrets.KEY }}"\n')
    assert scan(p) == []

def test_hardcoded_password():
    p = w('password: "supersecretpassword123"\n')
    assert scan(p)

def test_github_pat():
    p = w('token: ghp_' + 'a'*36 + '\n')
    assert any('GitHub PAT' in i for i in scan(p))

def test_expression_not_flagged():
    p = w('run: echo ${{ secrets.MY_SECRET }}\n')
    assert scan(p) == []
