class ListNode:
    __slots__=('val','next')
    def __init__(self,val=0,next=None):
        self.val=val; self.next=next

def build(arr):
    dummy=ListNode(0); cur=dummy
    for x in arr: cur.next=ListNode(x); cur=cur.next
    return dummy.next

def to_list(head):
    out=[]
    while head: out.append(head.val); head=head.next
    return out

def reverse(head):
    prev,cur=None,head
    while cur:
        nxt=cur.next; cur.next=prev; prev,cur=cur,nxt
    return prev

def has_cycle(head):
    slow=fast=head
    while fast and fast.next:
        slow=slow.next; fast=fast.next.next
        if slow is fast: return True
    return False

def detect_cycle(head):
    slow=fast=head
    while fast and fast.next:
        slow=slow.next; fast=fast.next.next
        if slow is fast:
            slow=head
            while slow is not fast: slow=slow.next; fast=fast.next
            return slow
    return None

def merge_two_sorted(l1,l2):
    dummy=ListNode(0); cur=dummy
    while l1 and l2:
        if l1.val<=l2.val: cur.next=l1; l1=l1.next
        else: cur.next=l2; l2=l2.next
        cur=cur.next
    cur.next=l1 or l2
    return dummy.next

def middle_node(head):
    slow=fast=head
    while fast and fast.next:
        slow=slow.next; fast=fast.next.next
    return slow

def remove_nth_from_end(head,n):
    dummy=ListNode(0,next=head); fast=dummy
    for _ in range(n+1): fast=fast.next
    slow=dummy
    while fast: slow=slow.next; fast=fast.next
    slow.next=slow.next.next
    return dummy.next

def add_two_numbers(l1,l2):
    dummy=ListNode(0); cur=dummy; carry=0
    while l1 or l2 or carry:
        v=(l1.val if l1 else 0)+(l2.val if l2 else 0)+carry
        carry=v//10; cur.next=ListNode(v%10); cur=cur.next
        l1=l1.next if l1 else None; l2=l2.next if l2 else None
    return dummy.next
