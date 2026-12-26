import sys,os; sys.path.insert(0,os.path.dirname(__file__))
from tries import *

def test_basic():
    t=Trie();t.insert("apple");t.insert("app");t.insert("application")
    assert t.search("app");assert t.search("apple");assert not t.search("appl")
    assert t.starts_with("app");assert not t.starts_with("banana")
def test_autocomplete():
    t=Trie()
    for w in ["car","card","care","dog","dot"]: t.insert(w)
    assert sorted(t.get_words_with_prefix("car"))==["car","card","care"]
def test_count():
    t=Trie()
    for w in ["car","card","care","dog"]: t.insert(w)
    assert t.count_words_with_prefix("car")==3
def test_word_break():
    assert word_break("leetcode",["leet","code"])
    assert word_break("applepenapple",["apple","pen"])
    assert not word_break("catsandog",["cats","dog","sand","and","cat"])
