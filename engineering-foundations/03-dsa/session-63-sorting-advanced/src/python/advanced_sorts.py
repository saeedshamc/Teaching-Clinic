def heapify(a,n,i):
    largest=i;l,r=2*i+1,2*i+2
    if l<n and a[l]>a[largest]: largest=l
    if r<n and a[r]>a[largest]: largest=r
    if largest!=i:
        a[i],a[largest]=a[largest],a[i];heapify(a,n,largest)

def heap_sort(arr):
    a=list(arr);n=len(a)
    for i in range(n//2-1,-1,-1): heapify(a,n,i)
    for end in range(n-1,0,-1):
        a[0],a[end]=a[end],a[0];heapify(a,end,0)
    return a

def counting_sort(arr):
    if not arr: return []
    k=max(arr)+1;count=[0]*k
    for x in arr: count[x]+=1
    for i in range(1,k): count[i]+=count[i-1]
    result=[0]*len(arr)
    for x in reversed(arr):
        count[x]-=1;result[count[x]]=x
    return result

def radix_sort(arr):
    if not arr: return []
    a=list(arr);max_val=max(a);exp=1
    while max_val//exp>0:
        a=_counting_by_digit(a,exp);exp*=10
    return a

def _counting_by_digit(a,exp):
    count=[0]*10
    for x in a: count[(x//exp)%10]+=1
    for i in range(1,10): count[i]+=count[i-1]
    result=[0]*len(a)
    for x in reversed(a):
        d=(x//exp)%10;count[d]-=1;result[count[d]]=x
    return result

def bucket_sort(arr):
    n=len(arr)
    if n==0: return []
    buckets=[[] for _ in range(n)]
    for x in arr:
        idx=int(x*n)
        buckets[min(idx,n-1)].append(x)
    for b in buckets: b.sort()
    return [x for b in buckets for x in b]

def is_sorted(arr): return all(arr[i]<=arr[i+1] for i in range(len(arr)-1))
