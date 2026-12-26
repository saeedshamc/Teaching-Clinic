def lower_bound(arr,x):
    lo,hi=0,len(arr)
    while lo<hi:
        mid=(lo+hi)//2
        if arr[mid]<x: lo=mid+1
        else: hi=mid
    return lo

def upper_bound(arr,x):
    lo,hi=0,len(arr)
    while lo<hi:
        mid=(lo+hi)//2
        if arr[mid]<=x: lo=mid+1
        else: hi=mid
    return lo

def search_insert(arr,x): return lower_bound(arr,x)

def search_with_duplicates(arr,x):
    lo,hi=0,len(arr)-1
    while lo<=hi:
        mid=(lo+hi)//2
        if arr[mid]<x: lo=mid+1
        elif arr[mid]>x: hi=mid-1
        else:
            if mid==0 or arr[mid-1]!=x: return mid
            hi=mid-1
    return -1

def min_eating_speed(piles,h):
    lo,hi=1,max(piles)
    while lo<hi:
        mid=(lo+hi)//2
        hours=sum((p+mid-1)//mid for p in piles)
        if hours<=h: hi=mid
        else: lo=mid+1
    return lo

def split_array_largest_sum(nums,m):
    def can_split(cap):
        pieces=1;cur=0
        for x in nums:
            if cur+x>cap: pieces+=1;cur=x
            else: cur+=x
        return pieces<=m
    lo,hi=max(nums),sum(nums)
    while lo<hi:
        mid=(lo+hi)//2
        if can_split(mid): hi=mid
        else: lo=mid+1
    return lo

def aggressive_cows(positions,k):
    positions=sorted(positions)
    def can_place(dist):
        count=1;last=positions[0]
        for p in positions[1:]:
            if p-last>=dist: count+=1;last=p
        return count>=k
    lo,hi=1,positions[-1]-positions[0]
    while lo<hi:
        mid=(lo+hi)//2
        if can_place(mid): lo=mid+1
        else: hi=mid
    return lo-1 if lo>1 else 0

def median_sorted_arrays(a,b):
    if len(a)>len(b): a,b=b,a
    m,n=len(a),len(b)
    lo,hi=0,m
    while lo<=hi:
        i=(lo+hi)//2;j=(m+n+1)//2-i
        aleft=a[i-1] if i>0 else float('-inf')
        aright=a[i] if i<m else float('inf')
        bleft=b[j-1] if j>0 else float('-inf')
        bright=b[j] if j<n else float('inf')
        if aleft<=bright and bleft<=aright:
            if (m+n)%2==1: return max(aleft,bleft)
            return (max(aleft,bleft)+min(aright,bright))/2
        if aleft>bright: hi=i-1
        else: lo=i+1
