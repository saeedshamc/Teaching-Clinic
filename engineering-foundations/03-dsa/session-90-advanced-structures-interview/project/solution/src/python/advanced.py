from collections import OrderedDict, deque

class LRUCache:
    """LRU Cache — O(1) get/put with OrderedDict."""
    def __init__(self, capacity):
        self.capacity = capacity
        self.cache = OrderedDict()

    def get(self, key):
        if key not in self.cache: return -1
        self.cache.move_to_end(key)
        return self.cache[key]

    def put(self, key, value):
        if key in self.cache:
            self.cache.move_to_end(key)
        self.cache[key] = value
        if len(self.cache) > self.capacity:
            self.cache.popitem(last=False)  # remove LRU

def min_window(s, t):
    """Minimum window substring containing all chars of t."""
    from collections import Counter
    if not s or not t or len(s) < len(t): return ""
    need = Counter(t)
    missing = len(need)
    left = 0
    formed = 0
    window_counts = Counter()
    best_len = float('inf')
    best_start = 0
    for right, char in enumerate(s):
        window_counts[char] += 1
        if window_counts[char] == need.get(char, 0):
            formed += 1
        while formed == missing:
            if right - left + 1 < best_len:
                best_len = right - left + 1
                best_start = left
            left_char = s[left]
            window_counts[left_char] -= 1
            if window_counts[left_char] < need.get(left_char, 0):
                formed -= 1
            left += 1
    return s[best_start:best_start + best_len] if best_len != float('inf') else ""

def longest_consecutive(nums):
    """Longest consecutive sequence — O(n) with set."""
    if not nums: return 0
    num_set = set(nums)
    best = 0
    for num in nums:
        if num - 1 not in num_set:  # start of sequence
            length = 1
            while num + length in num_set:
                length += 1
            best = max(best, length)
    return best

def sliding_window_max(nums, k):
    """Max in sliding window — monotonic deque O(n)."""
    from collections import deque
    dq = deque()  # indices, decreasing values
    result = []
    for i, num in enumerate(nums):
        while dq and dq[0] <= i - k:
            dq.popleft()
        while dq and nums[dq[-1]] < num:
            dq.pop()
        dq.append(i)
        if i >= k - 1:
            result.append(nums[dq[0]])
    return result
