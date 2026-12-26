import sys,os; sys.path.insert(0,os.path.dirname(__file__))
from sliding_window import *

def test_max_sum(): assert max_sum_fixed([2,1,5,1,3,2],3)==9
def test_max_sum_k_big(): assert max_sum_fixed([1,2],5) is None
def test_unique(): assert longest_unique_substring("abcabcbb")==3
def test_unique2(): assert longest_unique_substring("bbbbb")==1
def test_min_window(): assert min_window_substring("ADOBECODEBANC","ABC")=="BANC"
def test_anagrams(): assert count_anagrams("cbaebabacd","abc")==2
def test_k_distinct(): assert longest_with_k_distinct("eceba",2)==3
