import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from aclcheck import ACE, effective_perms

def P(s): return frozenset(s)

ACES = [
    ACE('owner', None, P('rw')),
    ACE('user', 'alice', P('rw')),
    ACE('user', 'bob', P('r')),
    ACE('group', None, P('r')),
    ACE('mask', None, P('rwx')),
    ACE('other', None, P('')),
]

def test_owner():
    assert effective_perms(ACES, 'root', {'dev'}, True, 'dev') == {'r','w'}

def test_named_user_alice():
    assert effective_perms(ACES, 'alice', set(), False, 'dev') == {'r','w'}

def test_named_user_bob():
    assert effective_perms(ACES, 'bob', set(), False, 'dev') == {'r'}

def test_stranger_gets_other():
    assert effective_perms(ACES, 'eve', {'othergrp'}, False, 'dev') == set()

def test_mask_limits():
    aces = [ACE('user','alice',P('rwx')), ACE('mask',None,P('r')), ACE('other',None,P(''))]
    assert effective_perms(aces, 'alice', set(), False, 'dev') == {'r'}
