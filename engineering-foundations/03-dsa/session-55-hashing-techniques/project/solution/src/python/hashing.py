from collections import defaultdict

def two_sum_hash(nums,target):
    seen={}
    for i,x in enumerate(nums):
        need=target-x
        if need in seen: return [seen[need],i]
        seen[x]=i
    return None

def group_anagrams(strs):
    groups=defaultdict(list)
    for s in strs:
        groups[''.join(sorted(s))].append(s)
    return list(groups.values())

def top_k_frequent(nums,k):
    freq=defaultdict(int)
    for x in nums: freq[x]+=1
    return sorted(freq,key=lambda x:-freq[x])[:k]

def subarray_sum(nums,k):
    """count subarrays summing to k using prefix+hash."""
    prefix=defaultdict(int); prefix[0]=1
    s=0; count=0
    for x in nums:
        s+=x
        count+=prefix.get(s-k,0)
        prefix[s]+=1
    return count

def longest_consecutive(nums):
    s=set(nums); best=0
    for x in s:
        if x-1 not in s:
            length=1; y=x
            while y+1 in s: y+=1; length+=1
            best=max(best,length)
    return best

def first_unique_char(s):
    freq=defaultdict(int)
    for c in s: freq[c]+=1
    for c in s:
        if freq[c]==1: return c
    return ''
