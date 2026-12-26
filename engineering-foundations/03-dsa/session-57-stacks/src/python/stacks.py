class Stack:
    def __init__(self): self.items=[]
    def push(self,x): self.items.append(x)
    def pop(self): return self.items.pop() if self.items else None
    def peek(self): return self.items[-1] if self.items else None
    def is_empty(self): return not self.items
    def size(self): return len(self.items)

def next_greater(nums):
    result=[-1]*len(nums); stack=[]
    for i,x in enumerate(nums):
        while stack and nums[stack[-1]]<x:
            result[stack.pop()]=x
        stack.append(i)
    return result

def daily_temperatures(temps):
    result=[0]*len(temps); stack=[]
    for i,t in enumerate(temps):
        while stack and temps[stack[-1]]<t:
            j=stack.pop(); result[j]=i-j
        stack.append(i)
    return result

def is_valid_parens(s):
    pairs={')':'(',']':'[','}':'{'}
    stack=[]
    for c in s:
        if c in '([{': stack.append(c)
        elif c in pairs:
            if not stack or stack.pop()!=pairs[c]: return False
    return not stack

def eval_rpn(tokens):
    stack=[]
    for t in tokens:
        if t in '+-*/':
            b=stack.pop(); a=stack.pop()
            stack.append({'+' :a+b,'-':a-b,'*':a*b,'/':int(a/b)}[t])
        else: stack.append(int(t))
    return stack[0]

def largest_rectangle(heights):
    """Largest rectangle in histogram — monotonic increasing stack."""
    stack=[]; best=0
    for i,h in enumerate(heights+[0]):
        start=i
        while stack and stack[-1][1]>h:
            idx,ht=stack.pop(); best=max(best,ht*(i-idx)); start=idx
        stack.append((start,h))
    return best

class MinStack:
    def __init__(self): self.stack=[]; self.mins=[]
    def push(self,x):
        self.stack.append(x)
        self.mins.append(min(x,self.mins[-1]) if self.mins else x)
    def pop(self): self.stack.pop(); self.mins.pop()
    def top(self): return self.stack[-1]
    def getMin(self): return self.mins[-1]
