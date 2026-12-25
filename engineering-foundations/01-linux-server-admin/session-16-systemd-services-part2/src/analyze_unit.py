"""Score a systemd unit's hardening directives."""
import configparser, sys

HARDENING = {
    'NoNewPrivileges': 2, 'ProtectSystem': 2, 'ProtectHome': 1, 'PrivateTmp': 1,
    'PrivateDevices': 1, 'ProtectKernelTunables': 1, 'ProtectKernelModules': 1,
    'ProtectControlGroups': 1, 'RestrictSUIDSGID': 1, 'LockPersonality': 1,
    'MemoryDenyWriteExecute': 1, 'RestrictRealtime': 1,
    'SystemCallFilter': 2, 'CapabilityBoundingSet': 2,
    'MemoryMax': 1, 'CPUQuota': 1, 'TasksMax': 1, 'LimitNOFILE': 1,
}

def analyze(path):
    cp = configparser.ConfigParser(strict=False, interpolation=None)
    cp.optionxform = str
    cp.read(path)
    if not cp.has_section('Service'):
        return {'score': 0, 'missing': list(HARDENING), 'present': []}
    present = [k for k in HARDENING if cp.has_option('Service', k)]
    score = sum(HARDENING[k] for k in present)
    return {'score': score, 'present': present,
            'missing': [k for k in HARDENING if k not in present]}

if __name__ == '__main__':
    r = analyze(sys.argv[1])
    print(f"hardening score: {r['score']}")
    print("present:", ', '.join(r['present']) or 'none')
    print("missing:", ', '.join(r['missing']))
