def linear_search(arr,x):
    for i,v in enumerate(arr):
        if v==x: return i
    return -1

def binary_search(arr,x):
    lo,hi=0,len(arr)-1
    while lo<=hi:
        mid=(lo+hi)//2
        if arr[mid]==x: return mid
        if arr[mid]<x: lo=mid+1
        else: hi=mid-1
    return -1

def first_occurrence(arr,x):
    lo,hi,ans=0,len(arr)-1,-1
    while lo<=hi:
        mid=(lo+hi)//2
        if arr[mid]==x: ans=mid;hi=mid-1
        elif arr[mid]<x: lo=mid+1
        else: hi=mid-1
    return ans

def last_occurrence(arr,x):
    lo,hi,ans=0,len(arr)-1,-1
    while lo<=hi:
        mid=(lo+hi)//2
        if arr[mid]==x: ans=mid;lo=mid+1
        elif arr[mid]<x: lo=mid+1
        else: hi=mid-1
    return ans

def search_rotated(arr,x):
    lo,hi=0,len(arr)-1
    while lo<=hi:
        mid=(lo+hi)//2
        if arr[mid]==x: return mid
        if arr[lo]<=arr[mid]:
            if arr[lo]<=x<arr[mid]: hi=mid-1
            else: lo=mid+1
        else:
            if arr[mid]<x<=arr[hi]: lo=mid+1
            else: hi=mid-1
    return -1

def search_2d(matrix,x):
    if not matrix or not matrix[0]: return False
    rows,cols=len(matrix),len(matrix[0])
    r,c=0,cols-1
    while r<rows and c>=0:
        if matrix[r][c]==x: return True
        if matrix[r][c]<x: r+=1
        else: c-=1
    return False

def days_needed(weights,cap):
    days=1;cur=0
    for w in weights:
        if cur+w>cap: days+=1;cur=w
        else: cur+=w
    return days

def ship_within_days(weights,days):
    lo,hi=max(weights),sum(weights)
    while lo<hi:
        mid=(lo+hi)//2
        if days_needed(weights,mid)<=days: hi=mid
        else: lo=mid+1
    return lo
