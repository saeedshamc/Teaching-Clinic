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

def quick_sort(arr,lo=0,hi=None):
    if hi is None: hi=len(arr)-1
    if lo<hi:
        p=partition(arr,lo,hi)
        quick_sort(arr,lo,p-1); quick_sort(arr,p+1,hi)
    return arr

def partition(arr,lo,hi):
    pivot=arr[hi]; i=lo
    for j in range(lo,hi):
        if arr[j]<=pivot: arr[i],arr[j]=arr[j],arr[i]; i+=1
    arr[i],arr[hi]=arr[hi],arr[i]
    return i

def power_divide(base,exp):
    if exp==0: return 1
    if exp<0: return 1/power_divide(base,-exp)
    h=power_divide(base,exp//2)
    return h*h if exp%2==0 else h*h*base

def count_inversions(arr):
    """Merge-sort based inversion counter — O(n log n)."""
    def sort_count(a):
        if len(a)<=1: return a,0
        mid=len(a)//2
        l,lc=sort_count(a[:mid]); r,rc=sort_count(a[mid:])
        merged=[];i=j=0;inv=lc+rc
        while i<len(l) and j<len(r):
            if l[i]<=r[j]: merged.append(l[i]);i+=1
            else: merged.append(r[j]);j+=1;inv+=len(l)-i
        merged.extend(l[i:]);merged.extend(r[j:])
        return merged,inv
    return sort_count(arr)[1]

def master_theorem(a,b,d):
    """Return complexity label for T(n)=aT(n/b)+O(n^d)."""
    import math
    log_b_a=math.log(a)/math.log(b)
    if d>log_b_a+1e-9: return 'O(n^%g)'%d
    if abs(d-log_b_a)<=1e-9: return 'O(n^%g log n)'%d
    return 'O(n^%g)'%log_b_a
