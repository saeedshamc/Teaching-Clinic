"""Parse journalctl-style lines: 'Mon DD HH:MM:SS host unit[pid]: message'."""
import re
from dataclasses import dataclass

LINE = re.compile(r'^(?P<ts>\w{3}\s+\d+\s+\d{2}:\d{2}:\d{2})\s+(?P<host>\S+)\s+(?P<unit>\S+?)(?:\[(?P<pid>\d+)\])?:\s+(?P<msg>.*)$')
SYSLOG = re.compile(r'^(?P<mon>\w{3})\s+(?P<day>\s?\d+)\s+(?P<time>\d{2}:\d{2}:\d{2})\s+(?P<host>\S+)\s+(?P<tag>\S+?):\s+(?P<msg>.*)$')

@dataclass
class Entry:
    timestamp: str
    host: str
    unit: str
    pid: int | None
    message: str

def parse_line(line):
    m = LINE.match(line.strip())
    if not m:
        m = SYSLOG.match(line.strip())
        if not m:
            return None
        d = m.groupdict()
        return Entry(f"{d['mon']} {d['day'].strip()} {d['time']}", d['host'], d['tag'], None, d['msg'])
    d = m.groupdict()
    return Entry(d['ts'], d['host'], d['unit'], int(d['pid']) if d['pid'] else None, d['msg'])

def parse_log(text):
    return [e for e in (parse_line(l) for l in text.splitlines()) if e]
