import heapq
from collections import Counter

def activity_selection(start, end):
    """Max non-overlapping activities — sort by end time."""
    n = len(start)
    activities = sorted(zip(end, start, range(n)), key=lambda x: x[0])
    selected = []
    last_end = float('-inf')
    for e, s, i in activities:
        if s >= last_end:
            selected.append(i)
            last_end = e
    return selected

def huffman_codes(freq):
    """Huffman coding — returns dict char->code."""
    if len(freq) <= 1:
        return {list(freq.keys())[0]: '0'} if freq else {}
    heap = [(f, i, [c]) for i, (c, f) in enumerate(freq.items())]
    heapq.heapify(heap)
    codes = {}
    counter = len(heap)
    while len(heap) > 1:
        f1, _, chars1 = heapq.heappop(heap)
        f2, _, chars2 = heapq.heappop(heap)
        for c in chars1: codes[c] = '0' + codes.get(c, '')
        for c in chars2: codes[c] = '1' + codes.get(c, '')
        heapq.heappush(heap, (f1 + f2, counter, chars1 + chars2))
        counter += 1
    return codes

def jump_game(nums):
    """Can we reach last index? Greedy — track farthest reach."""
    if len(nums) <= 1: return True
    max_reach = 0
    for i in range(len(nums) - 1):
        if i > max_reach: return False
        max_reach = max(max_reach, i + nums[i])
        if max_reach >= len(nums) - 1: return True
    return False

def jump_game_ii(nums):
    """Minimum jumps to reach end."""
    if len(nums) <= 1: return 0
    jumps = 0
    current_end = 0
    farthest = 0
    for i in range(len(nums) - 1):
        farthest = max(farthest, i + nums[i])
        if i == current_end:
            jumps += 1
            current_end = farthest
    return jumps

def coin_change_greedy(coins, amount):
    """Greedy coin change — NOT always optimal but fast."""
    coins = sorted(coins, reverse=True)
    count = 0
    for coin in coins:
        while amount >= coin:
            amount -= coin
            count += 1
    return count if amount == 0 else -1

def greedy_knapsack(weights, values, capacity):
    """Greedy knapsack by value/weight ratio — approximation."""
    items = sorted(zip(values, weights), key=lambda x: x[0]/x[1], reverse=True)
    total_value = 0
    for v, w in items:
        if w <= capacity:
            capacity -= w
            total_value += v
        else:
            # fractional (for fractional knapsack)
            total_value += v * (capacity / w)
            capacity = 0
            break
    return total_value

def meeting_rooms(intervals):
    """Min rooms needed — sort by start, track end times."""
    if not intervals: return 0
    events = []
    for s, e in intervals:
        events.append((s, 1))
        events.append((e, -1))
    events.sort(key=lambda x: (x[0], x[1]))
    rooms = max_rooms = 0
    for _, delta in events:
        rooms += delta
        max_rooms = max(max_rooms, rooms)
    return max_rooms
