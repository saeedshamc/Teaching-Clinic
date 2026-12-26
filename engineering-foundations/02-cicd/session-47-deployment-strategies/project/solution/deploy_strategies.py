"""Deployment strategy simulator — rolling, blue-green, canary."""
from dataclasses import dataclass, field

@dataclass
class Server:
    instances: list = field(default_factory=lambda: ['v1','v1','v1','v1'])
    traffic: dict = field(default_factory=lambda: {'v1': 100})
    healthy: set = field(default_factory=lambda: {'v1','v2'})

    def snapshot(self):
        return {'instances': list(self.instances), 'traffic': dict(self.traffic)}

def rolling(s: Server, new='v2', batch=1):
    """Replace instances one-by-one; stop on unhealthy."""
    steps = []
    for i in range(0, len(s.instances), batch):
        for j in range(i, min(i+batch, len(s.instances))):
            old = s.instances[j]
            s.instances[j] = new
            # traffic follows instance version
            _recalc_traffic(s)
        ok = _health(s, new)
        steps.append({'replaced': list(range(i, min(i+batch, len(s.instances)))), 'healthy': ok})
        if not ok:
            _rollback_instances(s, new, 'v1')
            return {'strategy':'rolling','steps':steps,'rolled_back':True}
    return {'strategy':'rolling','steps':steps,'rolled_back':False,'final':s.snapshot()}

def blue_green(s: Server, new='v2'):
    """Full switch after new env healthy."""
    s.instances = [new]*len(s.instances)
    s.traffic = {new: 100}
    return {'strategy':'blue-green','final':s.snapshot(),'rollback':'switch back to v1 instantly'}

def canary(s: Server, new='v2', steps_pct=(5,25,50,100)):
    """Gradual traffic shift with health gates."""
    logs = []
    for pct in steps_pct:
        s.traffic = {'v1': 100-pct, new: pct}
        ok = _health(s, new)
        logs.append({'pct': pct, 'traffic': dict(s.traffic), 'healthy': ok})
        if not ok:
            s.traffic = {'v1': 100}
            return {'strategy':'canary','logs':logs,'rolled_back':True}
    s.instances = [new]*len(s.instances)
    return {'strategy':'canary','logs':logs,'rolled_back':False,'final':s.snapshot()}

def _recalc_traffic(s):
    from collections import Counter
    c = Counter(s.instances)
    total = len(s.instances)
    s.traffic = {k: round(v/total*100) for k,v in c.items()}

def _health(s, version):
    return version in s.healthy

def _rollback_instances(s, bad, good):
    s.instances = [good if x==bad else x for x in s.instances]
    _recalc_traffic(s)

if __name__ == '__main__':
    import json
    print(json.dumps(rolling(Server(), 'v2', batch=2), indent=2))
    print(json.dumps(canary(Server(), 'v2'), indent=2))
