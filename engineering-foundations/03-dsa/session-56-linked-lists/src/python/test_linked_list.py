import sys,os; sys.path.insert(0,os.path.dirname(__file__))
from linked_list import *

def test_reverse(): assert to_list(reverse(build([1,2,3])))==[3,2,1]
def test_cycle():
    h=build([1,2,3]); h.next.next.next=h.next  # 3→2 cycle
    assert has_cycle(h)
    assert detect_cycle(h).val==2
def test_no_cycle(): assert not has_cycle(build([1,2,3]))
def test_merge(): assert to_list(merge_two_sorted(build([1,2,4]),build([1,3,4])))==[1,1,2,3,4,4]
def test_middle(): assert middle_node(build([1,2,3,4,5])).val==3
def test_remove_nth(): assert to_list(remove_nth_from_end(build([1,2,3,4,5]),2))==[1,2,3,5]
def test_add(): assert to_list(add_two_numbers(build([2,4,3]),build([5,6,4])))==[7,0,8]
