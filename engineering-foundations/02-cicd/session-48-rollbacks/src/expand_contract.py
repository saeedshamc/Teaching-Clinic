"""Expand-contract migration simulator — 5 safe steps."""
STEPS = [
    ('expand',   'ADD COLUMN email_new VARCHAR NULL'),
    ('deploy',   'app v2 reads email_new, falls back to email'),
    ('backfill', 'UPDATE users SET email_new = email WHERE email_new IS NULL'),
    ('switch',   'app v3 uses only email_new'),
    ('contract', 'DROP COLUMN email'),
]

def run():
    state = {'email': 'a@b.c', 'email_new': None}
    log = []
    for name, action in STEPS:
        log.append(f'{name}: {action}')
        if name == 'backfill':
            state['email_new'] = state['email']
        if name == 'contract':
            del state['email']
    return log, state

if __name__ == '__main__':
    for l in run()[0]: print(l)
