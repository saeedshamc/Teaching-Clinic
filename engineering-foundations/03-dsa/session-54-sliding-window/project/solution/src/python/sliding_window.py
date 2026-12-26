def max_sum_fixed(arr,k):
    if k>len(arr) or k<=0: return None
    ws=sum(arr[:k]); best=ws
    for i in range(k,len(arr)):
        ws+=arr[i]-arr[i-k]; best=max(best,ws)
    return best

def longest_unique_substring(s):
    seen={}; left=0; best=0
    for right,ch in enumerate(s):
        if ch in seen and seen[ch]>=left: left=seen[ch]+1
        seen[ch]=right; best=max(best,right-left+1)
    return best

def min_window_substring(s,t):
    if not s or not t or len(t)>len(s): return ""
    need={}
    for c in t: need[c]=need.get(c,0)+1
    missing=len(need); left=0; best_len=float('inf'); best=""
    for right,ch in enumerate(s):
        if ch in need:
            need[ch]-=1
            if need[ch]==0: missing-=1
        while missing==0:
            if right-left+1<best_len: best_len=right-left+1; best=s[left:right+1]
            lc=s[left]
            if lc in need:
                if need[lc]==0: missing+=1
                need[lc]+=1
            left+=1
    return best

def count_anagrams(s,p):
    if len(p)>len(s): return 0
    pc={}
    sc={}
    for c in p: pc[c]=pc.get(c,0)+1
    for c in s[:len(p)]: sc[c]=sc.get(c,0)+1
    count=1 if pc==sc else 0
    for i in range(len(p),len(s)):
        sc[s[i-len(p)]]-=1
        if sc[s[i-len(p)]]==0: del sc[s[i-len(p)]]
        sc[s[i]]=sc.get(s[i],0)+1
        if sc==pc: count+=1
    return count

def longest_with_k_distinct(s,k):
    from collections import defaultdict
    freq=defaultdict(int); left=0; best=0
    for right,ch in enumerate(s):
        freq[ch]+=1
        while len(freq)>k:
            freq[s[left]]-=1
            if freq[s[left]]==0: del freq[s[left]]
            left+=1
        best=max(best,right-left+1)
    return best
