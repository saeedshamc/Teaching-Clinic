#!/usr/bin/env python3
# Slow backend: sleeps N seconds then responds — for proxy_read_timeout demo.
import http.server, time, sys

SLEEP = float(sys.argv[1]) if len(sys.argv) > 1 else 3.0

class H(http.server.BaseHTTPRequestHandler):
    def do_GET(self):
        time.sleep(SLEEP)
        body = f"slow-response after {SLEEP}s\n".encode()
        self.send_response(200)
        self.send_header('Content-Type', 'text/plain')
        self.send_header('Content-Length', str(len(body)))
        self.end_headers()
        self.wfile.write(body)
    def log_message(self, *a): pass

http.server.HTTPServer(('0.0.0.0', 8080), H).serve_forever()
