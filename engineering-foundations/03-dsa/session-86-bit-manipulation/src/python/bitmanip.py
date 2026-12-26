def count_set_bits(n):
    """Count 1 bits — Brian Kernighan's algorithm."""
    count = 0
    while n:
        n &= n - 1  # clear lowest set bit
        count += 1
    return count

def is_power_of_two(n):
    """n is power of 2 iff n & (n-1) == 0."""
    return n > 0 and (n & (n - 1)) == 0

def single_number(nums):
    """Find single number in array where others appear twice — XOR."""
    result = 0
    for num in nums:
        result ^= num
    return result

def single_number_ii(nums):
    """Find single number where others appear 3 times — bit counting."""
    ones = 0
    twos = 0
    for num in nums:
        twos |= ones & num
        ones ^= num
        threes = ones & twos
        ones &= ~threes
        twos &= ~threes
    return ones

def reverse_bits(n, bits=32):
    """Reverse bits of 32-bit integer."""
    result = 0
    for i in range(bits):
        result = (result << 1) | (n & 1)
        n >>= 1
    return result

def missing_number(nums):
    """Find missing number in [0, n] — XOR or sum."""
    # XOR approach
    xor_all = 0
    for i in range(len(nums) + 1):
        xor_all ^= i
    for num in nums:
        xor_all ^= num
    return xor_all

def maximum_xor(nums):
    """Maximum XOR of any two numbers — trie or bit greedy."""
    # Bit-by-bit greedy: try to set each bit from MSB
    max_xor = 0
    mask = 0
    for bit in range(31, -1, -1):
        mask |= (1 << bit)
        prefixes = set()
        for num in nums:
            prefixes.add(num & mask)
        # try to achieve max_xor with this bit set
        candidate = max_xor | (1 << bit)
        for p in prefixes:
            if (p ^ candidate) in prefixes:
                max_xor = candidate
                break
    return max_xor

def count_bits(n):
    """Count total set bits in all numbers from 0 to n."""
    if n == 0: return 0
    # find largest power of 2 <= n
    p = 1
    while p * 2 <= n:
        p *= 2
    # numbers 0..p-1 have p/2 set bits in each of log2(p) positions
    # numbers p..n have p ones in MSB + count_bits(n-p)
    lower = p // 2 * (p.bit_length() - 1)
    return lower + p + count_bits(n - p) if n - p > 0 else lower + (n - p + 1)
