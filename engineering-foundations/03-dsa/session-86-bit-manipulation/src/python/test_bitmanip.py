import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from bitmanip import *

def test_count_set_bits():
    assert count_set_bits(7) == 3   # 111
    assert count_set_bits(8) == 1   # 1000
    assert count_set_bits(0) == 0

def test_is_power_of_two():
    assert is_power_of_two(1)
    assert is_power_of_two(16)
    assert not is_power_of_two(18)
    assert not is_power_of_two(0)

def test_single_number():
    assert single_number([4,1,2,1,2]) == 4
    assert single_number([2,2,1]) == 1

def test_single_number_ii():
    assert single_number_ii([2,2,3,2]) == 3
    assert single_number_ii([0,1,0,1,0,1,99]) == 99

def test_reverse_bits():
    assert reverse_bits(1, 8) == 128  # 00000001 -> 10000000
    assert reverse_bits(43261596, 32) == 964176192

def test_missing_number():
    assert missing_number([3,0,1]) == 2
    assert missing_number([9,6,4,2,3,5,7,0,1]) == 8

def test_maximum_xor():
    assert maximum_xor([3,10,5,25,2]) == 28  # 5^25=28? 25^5=28, 25^10=19
    # actually 25^5 = 28 (11001^00101=11100=28)

def test_count_bits():
    assert count_bits(0) == 0
    assert count_bits(1) == 1
    assert count_bits(2) == 2  # 0->0, 1->1, 2->10 → 0+1+1=2
