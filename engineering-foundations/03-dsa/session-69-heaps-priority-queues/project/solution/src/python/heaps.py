import heapq

class MinHeap:
    def __init__(self): self.h=[]
    def push(self,x): self.h.append(x);self._sift_up(len(self.h)-1)
    def pop(self):
        if not self.h: return None
        top=self.h[0];last=self.h.pop()
        if self.h: self.h[0]=last;self._sift_down(0)
        return top
    def peek(self): return self.h[0] if self.h else None
    def size(self): return len(self.h)
    def _sift_up(self,i):
        while i>0:
            p=(i-1)//2
            if self.h[p]<=self.h[i]: break
            self.h[p],self.h[i]=self.h[i],self.h[p];i=p
    def _sift_down(self,i):
        n=len(self.h)
        while True:
            l,r=2*i+1,2*i+2;m=i
            if l<n and self.h[l]<self.h[m]: m=l
            if r<n and self.h[r]<self.h[m]: m=r
            if m==i: break
            self.h[i],self.h[m]=self.h[m],self.h[i];i=m

class MaxHeap:
    def __init__(self): self.h=[]
    def push(self,x): heapq.heappush(self.h,-x)
    def pop(self): return -heapq.heappop(self.h) if self.h else None
    def peek(self): return -self.h[0] if self.h else None

def heap_sort(arr):
    a=list(arr);n=len(a)
    for i in range(n//2-1,-1,-1): _heapify(a,n,i)
    for end in range(n-1,0,-1):
        a[0],a[end]=a[end],a[0];_heapify(a,end,0)
    return a

def _heapify(a,n,i):
    largest=i;l,r=2*i+1,2*i+2
    if l<n and a[l]>a[largest]: largest=l
    if r<n and a[r]>a[largest]: largest=r
    if largest!=i:
        a[i],a[largest]=a[largest],a[i];_heapify(a,n,largest)

def top_k_largest(nums,k): return heapq.nlargest(k,nums)
def top_k_smallest(nums,k): return heapq.nsmallest(k,nums)

def merge_k_sorted(lists):
    heap=[]
    for i,lst in enumerate(lists):
        if lst: heapq.heappush(heap,(lst[0],i,0))
    result=[]
    while heap:
        val,i,j=heapq.heappop(heap)
        result.append(val)
        if j+1<len(lists[i]): heapq.heappush(heap,(lists[i][j+1],i,j+1))
    return result

def kth_largest(nums,k):
    return heapq.nlargest(k,nums)[-1] if k<=len(nums) else None

def median_stream():
    """Median of stream using two heaps — returns callable."""
    lo=[];hi=[]  # max-heap (negated), min-heap
    def add(x):
        heapq.heappush(lo,-x)
        heapq.heappush(hi,-heapq.heappop(lo))
        if len(hi)>len(lo): heapq.heappush(lo,-heapq.heappop(hi))
    def median():
        if not lo: return None
        if len(lo)>len(hi): return -lo[0]
        return (-lo[0]+hi[0])/2
    return add,median
