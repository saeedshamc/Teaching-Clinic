"""Parse and validate authorized_keys lines + ssh_config Host blocks."""
import re, base64

KEYTYPE = re.compile(r'(ssh-\w+|ecdsa-\w+|sk-\w+)\s+([A-Za-z0-9+/=]+)\s*(.*)$')

def parse_authorized_key(line):
    line = line.strip()
    if not line or line.startswith('#'):
        return None
    # options are everything before the keytype token
    m = KEYTYPE.search(line)
    if not m:
        return {'error': 'unparsed', 'raw': line}
    opts = line[:m.start()].strip().rstrip(',')
    try:
        raw = base64.b64decode(m.group(2) + '===', validate=False)
        blob_len = len(raw)
    except Exception:
        blob_len = -1
    return {
        'type': m.group(1),
        'options': opts,
        'comment': m.group(3).strip(),
        'blob_bytes': blob_len,
    }

def parse_ssh_config(text):
    hosts = []
    current = None
    for raw in text.splitlines():
        line = raw.strip()
        if not line or line.startswith('#'):
            continue
        m = re.match(r'^Host\s+(.+)$', line, re.I)
        if m:
            current = {'pattern': m.group(1), 'options': {}}
            hosts.append(current)
            continue
        m = re.match(r'^(\w+)\s+(.+)$', line)
        if m and current:
            current['options'][m.group(1).lower()] = m.group(2).strip()
    return hosts
