import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from ipcalc import subnet_info, in_same_subnet, network

def test_class_c_subnet():
    info = subnet_info('192.168.1.0/24')
    assert info['network'] == '192.168.1.0'
    assert info['broadcast'] == '192.168.1.255'
    assert info['total_hosts'] == 254
    assert info['first_host'] == '192.168.1.1'
    assert info['last_host'] == '192.168.1.254'

def test_slash30():
    info = subnet_info('10.0.0.0/30')
    assert info['total_hosts'] == 2
    assert info['first_host'] == '10.0.0.1'
    assert info['last_host'] == '10.0.0.2'

def test_same_subnet():
    assert in_same_subnet('192.168.1.5', '192.168.1.200', '192.168.1.0/24')
    assert not in_same_subnet('192.168.1.5', '192.168.2.5', '192.168.1.0/24')

def test_host_bits():
    info = subnet_info('10.1.2.3/16')
    assert info['prefix'] == 16
    assert info['network'] == '10.1.0.0'
    assert info['broadcast'] == '10.1.255.255'
