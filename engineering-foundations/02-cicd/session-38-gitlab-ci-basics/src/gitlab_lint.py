"""Minimal .gitlab-ci.yml validator."""
import sys, yaml

def validate(path):
    try:
        with open(path, encoding='utf-8') as f:
            ci = yaml.safe_load(f)
    except yaml.YAMLError as e:
        return [f'yaml parse error: {e}']
    errs = []
    if not isinstance(ci, dict): return ['not a mapping']
    stages = ci.get('stages') or []
    stage_names = {s for s in stages}
    for jname, job in ci.items():
        if jname.startswith('.') or jname in ('stages','variables','include','default','workflow','image','services') or not isinstance(job, dict): continue
        if 'script' not in job and 'trigger' not in job:
            errs.append(f'{jname}: missing script')
        st = job.get('stage')
        if st and st not in stage_names:
            errs.append(f'{jname}: stage "{st}" not in stages list')
    return errs

if __name__ == '__main__':
    bad = False
    for p in sys.argv[1:]:
        errs = validate(p)
        print(f'{p}: {"OK" if not errs else errs}')
        bad = bad or bool(errs)
    sys.exit(1 if bad else 0)
