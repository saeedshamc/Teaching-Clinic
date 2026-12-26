import sys,os; sys.path.insert(0,os.path.dirname(__file__))
from hashing import *

def test_two_sum(): assert two_sum_hash([2,7,11,15],9)==[0,1]
def test_two_sum_none(): assert two_sum_hash([3,2,4],6)==[1,2]
def test_anagrams():
    r=group_anagrams(["eat","tea","tan","ate","nat","bat"])
    assert sorted(map(sorted,r))==[['ate','eat','tea'],['bat'],['nat','tan']]
def test_topk(): assert top_k_frequent([1,1,1,2,2,3],2)==[1,2]
def test_subarray(): assert subarray_sum([1,1,1],2)==2
def test_consecutive(): assert longest_consecutive([100,4,200,1,3,2])==4
def test_unique(): assert first_unique_char("leetcode")=="l"
