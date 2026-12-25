"""Signal handling demo (cross-platform: SIGINT/SIGTERM).
Run: python sig-demo.py &  then  kill -TERM <pid>  (Linux) or Ctrl+C."""
import os, signal, sys, time

def handler(signum, frame):
    print(f"\n[got signal {signum}] — cleaning up gracefully", flush=True)
    sys.exit(0)

for sig in (signal.SIGINT, signal.SIGTERM):
    signal.signal(sig, handler)
print(f"PID={os.getpid()} — send SIGINT/SIGTERM to test", flush=True)
while True:
    time.sleep(1)
