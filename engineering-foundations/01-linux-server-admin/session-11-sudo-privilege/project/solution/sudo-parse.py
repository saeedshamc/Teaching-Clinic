"""Minimal sudoers parser — validates common patterns (offline check)."""
import re, sys

def parse_line(line):
    line = line.strip()
    if not line or line.startswith('#') or line.startswith('Defaults'):
        return None
    # user_spec host=(runas) tag: cmnd
    m = re.match(r'^(?P<user>\S+)\s+(?P<host>\S+)\s*(?:=\((?P<runas>[^)]*)\))?\s*(?P<tags>(?:\w+:\s*)*)(?P<cmnds>.+)$', line)
    if not m:
        return {'raw': line, 'error': 'unparsed'}
    return {
        'user': m.group('user'),
        'host': m.group('host'),
        'runas': m.group('runas') or '',
        'cmnds': m.group('cmnds').strip(),
    }

if __name__ == '__main__':
    for line in sys.stdin:
        r = parse_line(line)
        if r:
            print(r)
