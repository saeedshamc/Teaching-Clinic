"""Dependency audit — runs npm audit / pip-audit if available, parses results."""
import json, subprocess, sys, shutil

def _which(cmd):
    return shutil.which(cmd) or shutil.which(cmd + '.cmd') or shutil.which(cmd + '.exe')

def npm_audit(cwd='.'):
    npm = _which('npm')
    if not npm: return None, 'npm not installed'
    r = subprocess.run([npm,'audit','--json'], cwd=cwd, capture_output=True, text=True)
    try:
        data = json.loads(r.stdout or '{}')
    except json.JSONDecodeError:
        return None, 'npm audit output not json'
    vulns = data.get('vulnerabilities', {})
    highs = [k for k,v in vulns.items() if v.get('severity') in ('high','critical')]
    return {'total': len(vulns), 'high_or_critical': highs}, None

def pip_audit(cwd='.'):
    pa = _which('pip-audit')
    if not pa: return None, 'pip-audit not installed'
    r = subprocess.run([pa,'--format=json'], cwd=cwd, capture_output=True, text=True)
    try:
        deps = json.loads(r.stdout or '[]')
    except json.JSONDecodeError:
        return None, 'pip-audit output not json'
    return {'vulnerable': len(deps), 'packages': [d.get('name') for d in deps]}, None

if __name__ == '__main__':
    for name, fn in [('npm', npm_audit), ('pip', pip_audit)]:
        res, err = fn()
        if err: print(f'{name}: SKIP ({err})')
        else: print(f'{name}: {res}')
