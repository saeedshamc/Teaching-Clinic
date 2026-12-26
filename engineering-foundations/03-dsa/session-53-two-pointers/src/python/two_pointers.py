def two_sum_sorted(arr, target):
    l, r = 0, len(arr)-1
    while l < r:
        s = arr[l]+arr[r]
        if s==target: return [l,r]
        if s<target: l+=1
        else: r-=1
    return None

def three_sum(nums):
    nums = sorted(nums); res=[]; n=len(nums)
    for i in range(n-2):
        if i>0 and nums[i]==nums[i-1]: continue
        l,r=i+1,n-1
        while l<r:
            s=nums[i]+nums[l]+nums[r]
            if s==0:
                res.append([nums[i],nums[l],nums[r]])
                while l<r and nums[l]==nums[l+1]: l+=1
                while l<r and nums[r]==nums[r-1]: r-=1
                l+=1; r-=1
            elif s<0: l+=1
            else: r-=1
    return res

def container_water(height):
    l,r,best=0,len(height)-1,0
    while l<r:
        area=min(height[l],height[r])*(r-l)
        best=max(best,area)
        if height[l]<height[r]: l+=1
        else: r-=1
    return best

def is_palindrome_two_ptr(s):
    s=''.join(c.lower() for c in s if c.isalnum())
    l,r=0,len(s)-1
    while l<r:
        if s[l]!=s[r]: return False
        l+=1; r-=1
    return True

def remove_duplicates(arr):
    if not arr: return []
    slow=0
    for fast in range(1,len(arr)):
        if arr[fast]!=arr[slow]:
            slow+=1; arr[slow]=arr[fast]
    return arr[:slow+1]

def sort_colors(arr):
    """Dutch flag: 0s,1s,2s in place."""
    lo,mid,hi=0,0,len(arr)-1
    while mid<=hi:
        if arr[mid]==0: arr[lo],arr[mid]=arr[mid],arr[lo]; lo+=1; mid+=1
        elif arr[mid]==2: arr[mid],arr[hi]=arr[hi],arr[mid]; hi-=1
        else: mid+=1
    return arr
