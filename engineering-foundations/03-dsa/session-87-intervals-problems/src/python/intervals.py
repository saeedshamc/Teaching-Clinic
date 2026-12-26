def merge_intervals(intervals):
    """Merge overlapping intervals. O(n log n)."""
    if not intervals: return []
    intervals = sorted(intervals, key=lambda x: x[0])
    merged = [intervals[0][:]]
    for start, end in intervals[1:]:
        if start <= merged[-1][1]:
            merged[-1][1] = max(merged[-1][1], end)
        else:
            merged.append([start, end])
    return merged

def insert_interval(intervals, new_interval):
    """Insert interval and merge overlaps."""
    intervals = sorted(intervals + [new_interval], key=lambda x: x[0])
    return merge_intervals(intervals)

def erase_overlap_intervals(intervals):
    """Remove covered intervals — return non-covered parts."""
    if not intervals: return []
    intervals = sorted(intervals, key=lambda x: x[0])
    result = []
    cur_start, cur_end = intervals[0]
    for start, end in intervals[1:]:
        if start > cur_end:
            result.append([cur_start, cur_end])
            cur_start, cur_end = start, end
        else:
            cur_end = max(cur_end, end)
    result.append([cur_start, cur_end])
    return result

def min_meeting_rooms(intervals):
    """Min rooms needed — priority queue approach."""
    import heapq
    if not intervals: return 0
    intervals.sort(key=lambda x: x[0])
    heap = []  # min-heap of end times
    rooms = 0
    for start, end in intervals:
        if heap and heap[0] <= start:
            heapq.heappop(heap)  # room freed
        else:
            rooms += 1
        heapq.heappush(heap, end)
    return rooms

def meeting_rooms_ii(intervals):
    """Return list of room assignments for each interval."""
    if not intervals: return []
    indexed = sorted(enumerate(intervals), key=lambda x: x[1][0])
    import heapq
    heap = []  # (end_time, room_id)
    room_assignments = [0] * len(intervals)
    next_room = 0
    for idx, (start, end) in indexed:
        if heap and heap[0][0] <= start:
            _, room_id = heapq.heappop(heap)
        else:
            room_id = next_room
            next_room += 1
        heapq.heappush(heap, (end, room_id))
        room_assignments[idx] = room_id
    return room_assignments

def non_overlapping_intervals(intervals):
    """Min intervals to remove for non-overlapping — sort by end."""
    if not intervals: return 0
    intervals.sort(key=lambda x: x[1])
    count = 0
    last_end = float('-inf')
    for start, end in intervals:
        if start >= last_end:
            last_end = end
        else:
            count += 1
    return count

def interval_intersection(a, b):
    """Intersection of two interval lists."""
    result = []
    i = j = 0
    while i < len(a) and j < len(b):
        start = max(a[i][0], b[j][0])
        end = min(a[i][1], b[j][1])
        if start <= end:
            result.append([start, end])
        if a[i][1] < b[j][1]:
            i += 1
        else:
            j += 1
    return result

def can_attend_meetings(intervals):
    """Can attend all meetings — check non-overlapping."""
    intervals.sort(key=lambda x: x[0])
    for i in range(1, len(intervals)):
        if intervals[i][0] < intervals[i-1][1]:
            return False
    return True
