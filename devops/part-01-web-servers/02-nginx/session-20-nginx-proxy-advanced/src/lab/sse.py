#!/usr/bin/env python3
"""SSE-style streaming endpoint: emits 5 events with delays."""
import http.server, time

class H(http.server.BaseHTTPRequestHandler):
    def do_GET(self):
        self.send_response(200)
        self.send_header('Content-Type', 'text/event-stream')
        self.send_header('Cache-Control', 'no-cache')
        self.send_header('X-Accel-Buffering', 'no')
        self.end_headers()
        self.wfile.flush()
        for i in range(5):
            self.wfile.write(f'data: event-{i}\n\n'.encode())
            self.wfile.flush()
            time.sleep(0.5)
    def log_message(self, *a): pass

http.server.HTTPServer(('0.0.0.0', 8080), H).serve_forever()
