"""Validate a systemd unit file: required sections/keys + basic sanity."""
import configparser, sys

REQUIRED = {
    'Unit': ['Description'],
    'Service': ['ExecStart'],
    'Install': ['WantedBy'],
}

def validate(path):
    cp = configparser.ConfigParser(strict=False, interpolation=None)
    cp.optionxform = str
    try:
        cp.read(path)
    except configparser.Error as e:
        return [f"parse error: {e}"]
    errors = []
    for section, keys in REQUIRED.items():
        if not cp.has_section(section):
            errors.append(f"missing section [{section}]")
            continue
        for k in keys:
            if not cp.has_option(section, k):
                errors.append(f"missing {section}.{k}")
    # Type=oneshot must not have Restart=always ideally
    if cp.has_option('Service','Type') and cp.get('Service','Type') == 'oneshot':
        if cp.has_option('Service','Restart') and cp.get('Service','Restart') == 'always':
            errors.append("Type=oneshot with Restart=always is unusual")
    return errors

if __name__ == '__main__':
    errs = validate(sys.argv[1])
    if errs:
        for e in errs: print("ERR:", e)
        sys.exit(1)
    print("UNIT OK")
