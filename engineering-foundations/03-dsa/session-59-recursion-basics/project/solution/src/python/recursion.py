from functools import lru_cache

def factorial(n):
    if n<=1: return 1
    return n*factorial(n-1)

def fib_naive(n):
    if n<=1: return n
    return fib_naive(n-1)+fib_naive(n-2)

@lru_cache(maxsize=None)
def fib_memo(n):
    if n<=1: return n
    return fib_memo(n-1)+fib_memo(n-2)

def power(base,exp):
    if exp==0: return 1
    if exp<0: return 1/power(base,-exp)
    half=power(base,exp//2)
    return half*half if exp%2==0 else half*half*base

def sum_digits(n):
    if n<10: return n
    return n%10+sum_digits(n//10)

def is_palindrome_rec(s):
    if len(s)<=1: return True
    if s[0]!=s[-1]: return False
    return is_palindrome_rec(s[1:-1])

def binary_search_rec(arr,x,lo=0,hi=None):
    if hi is None: hi=len(arr)-1
    if lo>hi: return -1
    mid=(lo+hi)//2
    if arr[mid]==x: return mid
    if arr[mid]<x: return binary_search_rec(arr,x,mid+1,hi)
    return binary_search_rec(arr,x,lo,mid-1)

class TreeNode:
    __slots__=('val','left','right')
    def __init__(self,val=0,left=None,right=None):
        self.val=val; self.left=left; self.right=right

def tree_height(root):
    if root is None: return 0
    return 1+max(tree_height(root.left),tree_height(root.right))

def merge_sort_rec(arr):
    if len(arr)<=1: return arr
    mid=len(arr)//2
    return merge(merge_sort_rec(arr[:mid]),merge_sort_rec(arr[mid:]))

def merge(l,r):
    out=[];i=j=0
    while i<len(l) and j<len(r):
        if l[i]<=r[j]: out.append(l[i]);i+=1
        else: out.append(r[j]);j+=1
    out.extend(l[i:]);out.extend(r[j:]);return out
