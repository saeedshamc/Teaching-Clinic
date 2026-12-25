import sys, os, base64, struct
sys.path.insert(0, os.path.dirname(__file__))
from sshkey_parse import parse_authorized_key, parse_ssh_config

def make_key(keytype='ssh-ed25519'):
    # fake but structurally valid blob: string type + string key
    def s(x):
        b = x.encode(); return struct.pack('>I', len(b)) + b
    blob = s(keytype) + s('FAKEKEYDATA')
    return base64.b64encode(blob).decode()

def test_parse_simple_key():
    k = make_key()
    r = parse_authorized_key(f"{k.split('=')[0] if '=' in k else ''}ssh-ed25519 {k} user@host")
    # rebuild properly:
    r = parse_authorized_key(f"ssh-ed25519 {k} user@host")
    assert r['type'] == 'ssh-ed25519'
    assert r['comment'] == 'user@host'
    assert r['blob_bytes'] > 0

def test_parse_with_options():
    k = make_key()
    r = parse_authorized_key(f'from="10.0.0.0/8",no-pty ssh-ed25519 {k} deploy@x')
    assert 'from=' in r['options']
    assert 'no-pty' in r['options']

def test_comment_line():
    assert parse_authorized_key('# just a comment') is None

def test_ssh_config_hosts():
    text = open(os.path.join(os.path.dirname(__file__), 'ssh_config_sample')).read()
    hosts = parse_ssh_config(text)
    patterns = [h['pattern'] for h in hosts]
    assert 'ef-vm' in patterns
    assert 'github.com' in patterns
    ef = next(h for h in hosts if h['pattern'] == 'ef-vm')
    assert ef['options']['hostname'] == '192.168.1.100'
    assert ef['options']['user'] == 'alice'
