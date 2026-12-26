import sys,os; sys.path.insert(0,os.path.dirname(__file__))
from stacks import *

def test_stack():
    s=Stack(); s.push(1); s.push(2); assert s.peek()==2; assert s.pop()==2; assert s.size()==1
def test_next_greater(): assert next_greater([4,5,2,25,3,10])==[5,25,25,-1,10,-1]
def test_next_greater2():
    assert next_greater([2,1,2,4,3])==[4,2,4,-1,-1]
def test_temps(): assert daily_temperatures([73,74,75,71,69,72,76,73])==[1,1,4,2,1,1,0,0]
def test_parens(): assert is_valid_parens("()[]{}") and not is_valid_parens("([)]")
def test_rpn(): assert eval_rpn(["2","1","+","3","*"])==9
def test_histogram(): assert largest_rectangle([2,1,5,6,2,3])==10
def test_minstack():
    m=MinStack(); m.push(-2); m.push(0); m.push(-3)
    assert m.getMin()==-3; m.pop(); assert m.getMin()==-2
