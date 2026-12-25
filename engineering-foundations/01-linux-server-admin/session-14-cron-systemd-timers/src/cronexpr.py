"""Minimal 5-field cron expression parser/validator + next-run calculator."""
import re
from datetime import datetime, timedelta

_FIELDS = ['minute', 'hour', 'day', 'month', 'weekday']
RANGES = {'minute': (0,59), 'hour': (0,23), 'day': (1,31), 'month': (1,12), 'weekday': (0,7)}
NAMES = {
    'month': {'jan':1,'feb':2,'mar':3,'apr':4,'may':5,'jun':6,'jul':7,'aug':8,'sep':9,'oct':10,'nov':11,'dec':12},
    'weekday': {'sun':0,'mon':1,'tue':2,'wed':3,'thu':4,'fri':5,'sat':6},
}

def _parse_field(spec, lo, hi, field):
    vals = set()
    for part in spec.split(','):
        if part == '*':
            vals.update(range(lo, hi+1)); continue
        m = re.match(r'^(\*|\d+|[a-z]{3})(?:-(\d+|[a-z]{3}))?(/(\d+))?$', part)
        if not m:
            raise ValueError(f"bad field part: {part!r}")
        base, end, _, step = m.groups()
        step = int(step) if step else 1
        def val(x):
            if x is None: return None
            x = x.lower()
            if x.isdigit(): return int(x)
            table = NAMES.get(field, {})
            if x in table: return table[x]
            raise ValueError(f"bad name: {x}")
        start = lo if base == '*' else val(base)
        stop = (hi if base == '*' else start) if end is None else val(end)
        if start is None or stop is None or start > stop or start < lo or stop > hi:
            raise ValueError(f"bad range: {part!r} in {field}")
        vals.update(range(start, stop+1, step))
    return vals

def parse(expr):
    parts = expr.split()
    if len(parts) != 5:
        raise ValueError(f"need 5 fields, got {len(parts)}")
    out = {}
    for name, spec in zip(_FIELDS, parts):
        lo, hi = RANGES[name]
        if name == 'weekday':
            vals = _parse_field(spec, 0, 7, name)
            vals = {0 if v == 7 else v for v in vals}
        else:
            vals = _parse_field(spec, lo, hi, name)
        out[name] = vals
    return out

def matches(parsed, dt):
    return (dt.minute in parsed['minute'] and dt.hour in parsed['hour']
            and dt.day in parsed['day'] and dt.month in parsed['month']
            and (dt.weekday()+1) % 7 in parsed['weekday'])

def next_run(expr, after=None):
    parsed = parse(expr)
    dt = (after or datetime.now()).replace(second=0, microsecond=0) + timedelta(minutes=1)
    for _ in range(366*24*60):  # up to a year of minutes
        if matches(parsed, dt):
            return dt
        dt += timedelta(minutes=1)
    raise ValueError("no run within a year")
