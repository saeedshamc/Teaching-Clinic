"""Minimal GitHub Actions workflow validator (YAML-level checks)."""
import sys, yaml

def validate(path):
    with open(path, encoding='utf-8') as f:
        wf = yaml.safe_load(f)
    errs = []
    if not isinstance(wf, dict):
        return ['not a mapping']
    if 'on' not in wf and True not in wf: errs.append('missing "on" trigger')
    jobs = wf.get('jobs')
    if not jobs: errs.append('missing "jobs"')
    else:
        for jname, job in jobs.items():
            if not isinstance(job, dict):
                errs.append(f'job {jname}: not a mapping'); continue
            if 'runs-on' not in job: errs.append(f'job {jname}: missing runs-on')
            steps = job.get('steps') or []
            if not steps: errs.append(f'job {jname}: no steps')
            for i, st in enumerate(steps):
                if not isinstance(st, dict): errs.append(f'{jname}[{i}]: not a mapping'); continue
                if 'uses' not in st and 'run' not in st:
                    errs.append(f'{jname}[{i}]: neither uses nor run')
    return errs

if __name__ == '__main__':
    bad = False
    for p in sys.argv[1:]:
        errs = validate(p)
        print(f'{p}: {"OK" if not errs else errs}')
        bad = bad or bool(errs)
    sys.exit(1 if bad else 0)
