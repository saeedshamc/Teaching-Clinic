"""IPv4 address math: CIDR, subnet, broadcast, host count."""
import ipaddress

def network(cidr: str):
    return ipaddress.ip_network(cidr, strict=False)

def subnet_info(cidr: str) -> dict:
    n = network(cidr)
    return {
        'network': str(n.network_address),
        'broadcast': str(n.broadcast_address),
        'netmask': str(n.netmask),
        'prefix': n.prefixlen,
        'total_hosts': n.num_addresses - 2 if n.num_addresses > 2 else n.num_addresses,
        'first_host': str(n.network_address + 1) if n.num_addresses > 2 else str(n.network_address),
        'last_host': str(n.broadcast_address - 1) if n.num_addresses > 2 else str(n.broadcast_address),
    }

def in_same_subnet(ip1: str, ip2: str, cidr: str) -> bool:
    n = network(cidr)
    return ipaddress.ip_address(ip1) in n and ipaddress.ip_address(ip2) in n

def hosts_in(cidr: str):
    n = network(cidr)
    return [str(ip) for ip in n.hosts()]
