def bubble_sort(arr):
    a=list(arr);n=len(a);swaps=0
    for i in range(n):
        swapped=False
        for j in range(n-1-i):
            if a[j]>a[j+1]: a[j],a[j+1]=a[j+1],a[j];swapped=True;swaps+=1
        if not swapped: break
    return a

def selection_sort(arr):
    a=list(arr);n=len(a);swaps=0
    for i in range(n):
        m=i
        for j in range(i+1,n):
            if a[j]<a[m]: m=j
        if m!=i: a[i],a[m]=a[m],a[i];swaps+=1
    return a

def insertion_sort(arr):
    a=list(arr)
    for i in range(1,len(a)):
        key=a[i];j=i-1
        while j>=0 and a[j]>key: a[j+1]=a[j];j-=1
        a[j+1]=key
    return a

def is_sorted(arr): return all(arr[i]<=arr[i+1] for i in range(len(arr)-1))
