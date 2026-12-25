# Minimal Python app for deploy lab.
from http.server import BaseHTTPRequestHandler, HTTPServer

class H(BaseHTTPRequestHandler):
    def do_GET(self):
        self.send_response(200)
        self.send_header('content-type', 'text/plain')
        self.end_headers()
        self.wfile.write(b'python-app ok\n')
    def log_message(self, *a): pass

HTTPServer(('0.0.0.0', 8000), H).serve_forever()
