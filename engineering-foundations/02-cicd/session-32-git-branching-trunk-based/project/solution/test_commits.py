import re, sys, os
sys.path.insert(0, os.path.dirname(__file__))

PAT = re.compile(r'^(feat|fix|chore|docs|style|refactor|perf|test|build|ci|revert)(\(.+\))?!?: .+')

def valid(msg):
    return bool(PAT.match(msg.strip()))

if __name__ == '__main__':
    tests = {
        'feat(auth): add login': True,
        'fix: handle null': True,
        'feat!: breaking api': True,
        'chore(deps): bump nginx': True,
        'add login feature': False,
        'feat add login': False,
        'FIX: caps not allowed? actually ok per rules? no — type must be lowercase': False,
    }
    ok = True
    for msg, want in tests.items():
        got = valid(msg)
        status = 'OK' if got == want else 'MISMATCH'
        if got != want: ok = False
        print(f'{status}: {msg!r} -> {got} (want {want})')
    sys.exit(0 if ok else 1)
