import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from dp_classic2 import *

def test_word_break():
    assert word_break("leetcode", ["leet","code"])
    assert not word_break("catsandog", ["cats","dog","sand","and","cat"])

def test_min_word_break():
    assert min_word_break("leetcode", ["leet","code"]) == 2
    assert min_word_break("catsandog", ["cats","dog","sand","and","cat"]) == -1

def test_longest_palindrome():
    assert longest_palindromic_substring("babad") in ["bab","aba"]
    assert longest_palindromic_substring("cbbd") == "bb"
    assert longest_palindromic_substring("") == ""

def test_palindrome_partitioning():
    # "aab" → ["aa","b"] → 1 cut
    assert palindrome_partitioning_min_cuts("aab") == 1
    # "a" → 0 cuts
    assert palindrome_partitioning_min_cuts("a") == 0

def test_max_profit_jobs():
    start = [1,2,3,3]
    end = [3,4,5,6]
    profit = [50,10,40,70]
    # jobs sorted by end: (1,3,50), (2,4,10), (3,5,40), (3,6,70)
    # best: (1,3,50)+(3,6,70)=120 or (2,4,10)+(3,6,70)=80 or (3,5,40)+(3,6,70)? overlap
    # actually (1,3,50)+(3,6,70) = 120 (end 3 <= start 3)
    assert max_profit_job_scheduling(start, end, profit) == 120
