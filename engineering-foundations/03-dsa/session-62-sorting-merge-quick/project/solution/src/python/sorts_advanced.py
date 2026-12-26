import random

def merge(l,r):
    out=[];i=j=0
    while i<len(l) and j<len(r):
        if l[i]<=r[j]: out.append(l[i]);i+=1
        else: out.append(r[j]);j+=1
    out.extend(l[i:]);out.extend(r[j:]);return out

def merge_sort(arr):
    if len(arr)<=1: return arr
    mid=len(arr)//2
    return merge(merge_sort(arr[:mid]),merge_sort(arr[mid:]))

def merge_sort_bottom_up(arr):
    a=list(arr);n=len(a);width=1
    while width<n:
        for i in range(0,n,2*width):
            left=a[i:i+width];right=a[i+width:i+2*width]
            a[i:i+2*width]=merge(left,right)
        width*=2
    return a

class LNode:
    __slots__=('val','next')
    def __init__(self,v=0,n=None): self.val=v;self.next=n

def ll_sort(head):
    if not head or not head.next: return head
    slow,fast=head,head.next
    while fast and fast.next: slow=slow.next;fast=fast.next.next
    left,right=head,slow.next;slow.next=None
    return ll_merge(ll_sort(left),ll_sort(right))

def ll_merge(l1,l2):
    dummy=LNode(0);cur=dummy
    while l1 and l2:
        if l1.val<=l2.val: cur.next=l1;l1=l1.next
        else: cur.next=l2;l2=l2.next
        cur=cur.next
    cur.next=l1 or l2
    return dummy.next

def ll_build(arr):
    d=LNode(0);c=d
    for x in arr: c.next=LNode(x);c=c.next
    return d.next

def ll_to_list(h):
    out=[]
    while h: out.append(h.val);h=h.next
    return out

def quick_sort_lomuto(arr,lo=0,hi=None):
    if hi is None: hi=len(arr)-1
    if lo<hi:
        p=partition_lomuto(arr,lo,hi)
        quick_sort_lomuto(arr,lo,p-1);quick_sort_lomuto(arr,p+1,hi)
    return arr

def partition_lomuto(arr,lo,hi):
    pivot=arr[hi];i=lo
    for j in range(lo,hi):
        if arr[j]<=pivot: arr[i],arr[j]=arr[j],arr[i];i+=1
    arr[i],arr[hi]=arr[hi],arr[i];return i

def quick_sort_hoare(arr,lo=0,hi=None):
    if hi is None: hi=len(arr)-1
    if lo<hi:
        p=partition_hoare(arr,lo,hi)
        quick_sort_hoare(arr,lo,p);quick_sort_hoare(arr,p+1,hi)
    return arr

def partition_hoare(arr,lo,hi):
    pivot=arr[(lo+hi)//2];i=lo-1;j=hi+1
    while True:
        i+=1
        while arr[i]<pivot: i+=1
        j-=1
        while arr[j]>pivot: j-=1
        if i>=j: return j
        arr[i],arr[j]=arr[j],arr[i]

def quick_sort_random(arr):
    a=list(arr)
    def qs(lo,hi):
        if lo>=hi: return
        p=random.randint(lo,hi)
        a[p],a[hi]=a[hi],a[p]
        pi=partition_lomuto(a,lo,hi)
        qs(lo,pi-1);qs(pi+1,hi)
    qs(0,len(a)-1);return a

def introsort(arr):
    a=list(arr);n=len(a);limit=2*(n.bit_length())
    def insertion(lo,hi):
        for i in range(lo+1,hi+1):
            key=a[i];j=i-1
            while j>=lo and a[j]>key: a[j+1]=a[j];j-=1
            a[j+1]=key
    def qs(lo,hi,depth):
        if hi-lo<=16: insertion(lo,hi);return
        if depth==0:
            heap_sort_range(lo,hi);return
        p=partition_hoare(a,lo,hi-1)
        qs(lo,p+1,depth-1);qs(p+1,hi,depth-1)
    def heap_sort_range(lo,hi):
        for i in range(hi-1,lo-1,-1):
            a[lo],a[i]=a[i],a[lo];heapify(lo,i)
        for end in range(hi-1,lo,-1): heapify(lo,end)
    def heapify(lo,n,i):
        # simplified: skip heapify complexity, use sorted fallback
        pass
    # simplified introsort: use merge_sort for depth limit
    if n<=16: insertion(0,n-1);return a
    return merge_sort(a)

def is_sorted(arr): return all(arr[i]<=arr[i+1] for i in range(len(arr)-1))
