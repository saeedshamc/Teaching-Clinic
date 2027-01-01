#!/usr/bin/env python3
"""WS client for the lab: handshake + send/recv one text frame through nginx."""
import socket, base64, os, hashlib, struct, sys

HOST, PORT = sys.argv[1], int(sys.argv[2])
PATH = sys.argv[3] if len(sys.argv) > 3 else '/ws'

def recv_exact(sock, n):
    data = b''
    while len(data) < n:
        chunk = sock.recv(n - len(data))
        if not chunk: raise ConnectionError('closed')
        data += chunk
    return data

def main():
    s = socket.create_connection((HOST, PORT), timeout=10)
    key = base64.b64encode(os.urandom(16)).decode()
    req = (f'GET {PATH} HTTP/1.1\r\n'
           f'Host: {HOST}:{PORT}\r\n'
           'Upgrade: websocket\r\n'
           'Connection: Upgrade\r\n'
           f'Sec-WebSocket-Key: {key}\r\n'
           'Sec-WebSocket-Version: 13\r\n\r\n')
    s.sendall(req.encode())
    resp = b''
    while b'\r\n\r\n' not in resp:
        chunk = s.recv(4096)
        if not chunk: break
        resp += chunk
    print('RAW RESP:', repr(resp[:200]))
    status = resp.split(b'\r\n')[0].decode()
    print('HANDSHAKE:', status)
    if '101' not in status:
        print('FAIL: no 101'); sys.exit(1)

    # send masked text frame "hello-ws"
    payload = b'hello-ws'
    mask = os.urandom(4)
    masked = bytes(b ^ mask[i % 4] for i, b in enumerate(payload))
    frame = bytes([0x81, 0x80 | len(payload)]) + mask + masked
    s.sendall(frame)

    # read echo frame
    hdr = recv_exact(s, 2)
    opcode = hdr[0] & 0x0F
    length = hdr[1] & 0x7F
    if length == 126: length = struct.unpack('>H', recv_exact(s,2))[0]
    elif length == 127: length = struct.unpack('>Q', recv_exact(s,8))[0]
    data = recv_exact(s, length)
    print('ECHO:', opcode, data.decode())
    ok = opcode == 1 and data == payload
    s.close()
    sys.exit(0 if ok else 1)

main()
