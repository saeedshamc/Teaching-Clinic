"""Simplified POSIX ACL evaluator.

An ACL entry: (tag, qualifier, perms) where tag in {'user','group','mask','other'}.
Access check order: owner -> named user -> owning group -> named group -> other.
Mask limits group-class (named users + named groups + owning group) perms.
"""
from dataclasses import dataclass

@dataclass(frozen=True)
class ACE:
    tag: str          # 'user' | 'group' | 'mask' | 'other' | 'owner'
    who: str | None   # username/groupname for named entries
    perms: frozenset  # subset of {'r','w','x'}

def effective_perms(aces, who_user, who_groups, is_owner, file_group='dev'):
    """Return set of effective perms for who_user."""
    # collect matching entries
    owner_entry = next((a for a in aces if a.tag == 'owner'), None)
    named_user = next((a for a in aces if a.tag == 'user' and a.who == who_user), None)
    owning_group = next((a for a in aces if a.tag == 'group' and a.who is None), None)
    named_group = next((a for a in aces if a.tag == 'group' and a.who in who_groups), None)
    other = next((a for a in aces if a.tag == 'other'), None)
    mask = next((a for a in aces if a.tag == 'mask'), None)

    if is_owner and owner_entry:
        return set(owner_entry.perms)
    if named_user:
        base = set(named_user.perms)
        return base & set(mask.perms) if mask else base
    if owning_group and file_group in who_groups:
        base = set(owning_group.perms)
        return base & set(mask.perms) if mask else base
    if named_group:
        base = set(named_group.perms)
        return base & set(mask.perms) if mask else base
    return set(other.perms) if other else set()
