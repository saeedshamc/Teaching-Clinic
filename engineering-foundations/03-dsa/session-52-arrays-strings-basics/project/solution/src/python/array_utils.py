def reverse_in_place(arr):
    l, r = 0, len(arr)-1
    while l < r:
        arr[l], arr[r] = arr[r], arr[l]
        l += 1; r -= 1
    return arr

def rotate(arr, k):
    n = len(arr); k %= n
    if k == 0: return arr
    return arr[-k:] + arr[:-k]

def dedupe_sorted(arr):
    if not arr: return []
    out = [arr[0]]
    for x in arr[1:]:
        if x != out[-1]: out.append(x)
    return out

def move_zeros(arr):
    arr = list(arr)
    nz = [x for x in arr if x != 0]
    return nz + [0]*(len(arr)-len(nz))

def max_subarray(arr):
    best = cur = arr[0]
    for x in arr[1:]:
        cur = max(x, cur+x)
        best = max(best, cur)
    return best

def two_sum_sorted(arr, target):
    l, r = 0, len(arr)-1
    while l < r:
        s = arr[l] + arr[r]
        if s == target: return [l, r]
        if s < target: l += 1
        else: r -= 1
    return None

def is_palindrome(s):
    s = ''.join(c.lower() for c in s if c.isalnum())
    return s == s[::-1]
