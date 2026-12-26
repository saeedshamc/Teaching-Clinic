import sys,os; sys.path.insert(0,os.path.dirname(__file__))
from searching import *

def test_linear(): assert linear_search([4,2,7,1],7)==2
def test_binary(): assert binary_search([1,3,5,7,9],7)==3; assert binary_search([1,3],4)==-1
def test_first_last():
    a=[1,2,2,2,3,4,4,4,5]
    assert first_occurrence(a,4)==5; assert last_occurrence(a,4)==7
def test_rotated(): assert search_rotated([4,5,6,7,0,1,2],0)==4; assert search_rotated([4,5,6,7,0,1,2],3)==-1
def test_2d(): assert search_2d([[1,4,7,11],[2,5,8,12],[3,6,9,16],[10,13,14,17]],5)
def test_ship(): assert ship_within_days([1,2,3,4,5,6,7,8,9,10],5)==15
