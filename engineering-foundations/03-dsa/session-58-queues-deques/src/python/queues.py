from collections import deque

class Queue:
    def __init__(self): self.d=deque()
    def enqueue(self,x): self.d.append(x)
    def dequeue(self): return self.d.popleft() if self.d else None
    def peek(self): return self.d[0] if self.d else None
    def is_empty(self): return not self.d
    def size(self): return len(self.d)

def max_sliding_window(nums,k):
    dq=deque(); result=[]
    for i,x in enumerate(nums):
        while dq and nums[dq[-1]]<=x: dq.pop()
        dq.append(i)
        if dq[0]<=i-k: dq.popleft()
        if i>=k-1: result.append(nums[dq[0]])
    return result

class CircularBuffer:
    def __init__(self,capacity):
        self.buf=[None]*capacity; self.head=self.tail=self.size=0; self.cap=capacity
    def push(self,x):
        if self.size==self.cap: return False
        self.buf[self.tail]=x; self.tail=(self.tail+1)%self.cap; self.size+=1
        return True
    def pop(self):
        if self.size==0: return None
        x=self.buf[self.head]; self.head=(self.head+1)%self.cap; self.size-=1
        return x
    def is_full(self): return self.size==self.cap

def kth_largest(nums,k):
    """Min-heap of size k — O(n log k)."""
    import heapq
    heap=[]
    for x in nums:
        if len(heap)<k: heapq.heappush(heap,x)
        elif x>heap[0]: heapq.heapreplace(heap,x)
    return heap[0] if heap else None

def bfs_levels(graph,start):
    """BFS returning levels — queue usage."""
    visited={start}; q=deque([start]); levels=[]
    while q:
        level_size=len(q); level=[]
        for _ in range(level_size):
            node=q.popleft(); level.append(node)
            for nb in graph.get(node,[]):
                if nb not in visited:
                    visited.add(nb); q.append(nb)
        levels.append(level)
    return levels
