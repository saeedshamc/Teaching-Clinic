"""Static lint for common nginx config mistakes."""
import re, sys

def lint(path):
    text = open(path).read()
    issues = []
    if 'server {' not in text:
        issues.append('no server block')
    if 'listen' not in text:
        issues.append('no listen directive')
    # proxy_pass without trailing slash mismatch warning
    for m in re.finditer(r'location\s+(/\S*)\s*\{[^}]*proxy_pass\s+(\S+);', text, re.S):
        loc, target = m.group(1), m.group(2)
        # classic footgun: location without trailing slash + proxy_pass with slash
        if not loc.endswith('/') and target.endswith('/'):
            issues.append(f'proxy_pass URI footgun: location {loc} (no slash) + {target} (slash) — path may double')
    if 'proxy_set_header Host' not in text and 'proxy_pass' in text:
        issues.append('proxy_pass without Host header — backend may misbehave')
    if 'try_files' not in text and 'root' in text:
        issues.append('static root without try_files — directory listing risk')
    if re.search(r'location\s+/\s*\{[^}]*autoindex\s+on', text, re.S):
        issues.append('autoindex on — directory listing enabled (security risk)')
    return issues

if __name__ == '__main__':
    for i in lint(sys.argv[1]):
        print('WARN:', i)
    print('lint done')
