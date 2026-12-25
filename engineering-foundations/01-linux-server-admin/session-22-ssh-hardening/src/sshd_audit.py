"""Audit an sshd_config file for security posture."""
import sys, re

CHECKS = {
    'PasswordAuthentication no': ('PasswordAuthentication', 'no'),
    'PermitRootLogin not yes':   ('PermitRootLogin', None),  # special
    'PubkeyAuthentication yes':  ('PubkeyAuthentication', 'yes'),
    'MaxAuthTries <= 4':         ('MaxAuthTries', None),
    'ClientAliveInterval set':   ('ClientAliveInterval', None),
    'X11Forwarding no':          ('X11Forwarding', 'no'),
    'AllowTcpForwarding no':     ('AllowTcpForwarding', 'no'),
    'PermitTunnel no':           ('PermitTunnel', 'no'),
    'LogLevel VERBOSE/INFO':     ('LogLevel', None),
}

def parse(path):
    kv = {}
    for line in open(path):
        line = line.strip()
        if not line or line.startswith('#'):
            continue
        parts = line.split(None, 1)
        if len(parts) == 2:
            kv[parts[0].lower()] = parts[1].strip()
    return kv

def audit(path):
    kv = parse(path)
    results = []
    results.append(('PasswordAuthentication disabled',
                    kv.get('passwordauthentication') == 'no',
                    kv.get('passwordauthentication', 'MISSING')))
    prl = kv.get('permitrootlogin', 'yes')
    results.append(('PermitRootLogin not "yes"', prl != 'yes', prl))
    results.append(('PubkeyAuthentication on',
                    kv.get('pubkeyauthentication', 'yes') == 'yes',
                    kv.get('pubkeyauthentication', 'default-yes')))
    mat = kv.get('maxauthtries', '6')
    results.append(('MaxAuthTries <= 4', mat.isdigit() and int(mat) <= 4, mat))
    results.append(('ClientAliveInterval set',
                    'clientaliveinterval' in kv, kv.get('clientaliveinterval', 'MISSING')))
    results.append(('X11Forwarding off',
                    kv.get('x11forwarding', 'yes') == 'no', kv.get('x11forwarding', 'default-yes')))
    results.append(('AllowTcpForwarding off',
                    kv.get('allowtcpforwarding', 'yes') == 'no', kv.get('allowtcpforwarding', 'default-yes')))
    results.append(('PermitTunnel off',
                    kv.get('permittunnel', 'no') == 'no', kv.get('permittunnel', 'default-no')))
    results.append(('Strong KexAlgorithms',
                    'curve25519' in kv.get('kexalgorithms','') or 'sha512' in kv.get('kexalgorithms',''),
                    kv.get('kexalgorithms', 'MISSING')[:40]))
    return results

if __name__ == '__main__':
    for name, ok, val in audit(sys.argv[1]):
        print(f"[{'PASS' if ok else 'WARN'}] {name}: {val}")
