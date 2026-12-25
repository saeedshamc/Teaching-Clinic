"""Permission bit evaluator — models Linux rwx checks (access(2) simplified).

mode: 3-digit octal string like "640" (owner/group/other)
who: 'owner' | 'group' | 'other'
perm: 'r' | 'w' | 'x'
"""

_BITS = {'r': 4, 'w': 2, 'x': 1}

def has_perm(mode: str, who: str, perm: str) -> bool:
    if len(mode) != 3 or not mode.isdigit():
        raise ValueError(f"bad mode: {mode}")
    idx = {'owner': 0, 'group': 1, 'other': 2}[who]
    digit = int(mode[idx])
    return bool(digit & _BITS[perm])

def symbolic_to_octal(spec: str, current: str = "000") -> str:
    """Tiny subset: u/g/o/a + r/w/x + +/-/= e.g. 'u+x', 'o-r', 'a=r'."""
    if len(spec) < 3 or spec[1] not in '+-=':
        raise ValueError(f"bad spec: {spec}")
    who = spec[0]
    op = spec[1]
    perms = spec[2:]
    digits = [int(c) for c in current]
    targets = {'u': [0], 'g': [1], 'o': [2], 'a': [0, 1, 2]}[who]
    mask = sum(_BITS[p] for p in perms)
    for i in targets:
        if op == '+':
            digits[i] |= mask
        elif op == '-':
            digits[i] &= ~mask & 7
        else:
            digits[i] = mask
    return ''.join(str(d) for d in digits)
