#!/usr/bin/env python3
"""Minimal WebSocket echo server (stdlib only).

Handles the HTTP Upgrade handshake and echoes one text frame back.
Used to verify nginx passes Upgrade headers correctly.
"""
import socket, base64, hashlib, struct, threading, os

HOST, PORT = '0.0.0.0', 8080

def ws_accept(key: str) -> str:
    GUID = '258EAFA5-E914-47DA-95CA-C5AB0DC85B11'
    return base64.b64encode(
        hashlib.sha1((key + GUID).encode()).digest()
    ).decode()

def read_frame(conn):
    """Read one WS frame (client→server is always masked)."""
    hdr = conn.recv(2)
    if len(hdr) < 2: return None
    opcode = hdr[0] & 0x0F
    masked = hdr[1] & 0x80
    length = hdr[1] & 0x7F
    if length == 126:
        length = struct.unpack('>H', conn.recv(2))[0]
    elif length == 127:
        length = struct.unpack('>Q', conn.recv(8))[0]
    mask = conn.recv(4) if masked else b'\x00'*4
    payload = b''
    while len(payload) < length:
        chunk = conn.recv(length - len(payload))
        if not chunk: break
        payload += chunk
    if masked:
        payload = bytes(b ^ mask[i % 4] for i, b in enumerate(payload))
    return opcode, payload

def send_frame(conn, opcode, payload: bytes):
    """Send unmasked server→client frame."""
    header = bytes([0x80 | opcode])
    n = len(payload)
    if n < 126:
        header += bytes([n])
    elif n < 65536:
        header += bytes([126]) + struct.pack('>H', n)
    else:
        header += bytes([127]) + struct.pack('>Q', n)
    conn.sendall(header + payload)

def handle(conn):
    try:
        # Read HTTP headers until \r\n\r\n
        req = b''
        while b'\r\n\r\n' not in req:
            chunk = conn.recv(4096)
            if not chunk: return
            req += chunk
        head = req.split(b'\r\n\r\n')[0].decode()
        import sys; print('KEYS:' + ','.join(l.split(':')[0] for l in head.split('\r\n')) + ' KEY=' + str('sec-websocket-key:' in head.lower()), file=sys.stderr, flush=True)
        lines = head.split('\r\n')
        key = next((l.split(':',1)[1].strip() for l in lines
                    if l.lower().startswith('sec-websocket-key:')), None)
        if not key:
            conn.sendall(b'HTTP/1.1 400 Bad Request\r\n\r\n')
            return
        accept = ws_accept(key)
        conn.sendall(
            ('HTTP/1.1 101 Switching Protocols\r\n'
            'Upgrade: websocket\r\n'
            'Connection: Upgrade\r\n'
            f'Sec-WebSocket-Accept: {accept}\r\n\r\n').encode()
        )
        # WS loop: echo text frames until close
        while True:
            frame = read_frame(conn)
            if frame is None: break
            opcode, payload = frame
            if opcode == 0x8:  # close
                send_frame(conn, 0x8, payload)
                break
            if opcode == 0x9:  # ping → pong
                send_frame(conn, 0xA, payload)
                continue
            send_frame(conn, opcode, payload)  # echo
    except Exception:
        import traceback; traceback.print_exc()
    finally:
        conn.close()

def main():
    srv = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    srv.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
    srv.bind((HOST, PORT))
    srv.listen(50)
    print(f'WS echo on :{PORT}', flush=True)
    while True:
        conn, _ = srv.accept()
        threading.Thread(target=handle, args=(conn,), daemon=True).start()

if __name__ == '__main__':
    main()
