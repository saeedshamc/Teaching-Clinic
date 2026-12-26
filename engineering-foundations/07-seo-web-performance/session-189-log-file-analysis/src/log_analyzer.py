"""Server log analysis for SEO: crawl patterns, bot traffic, error analysis."""
import re
from dataclasses import dataclass, field
from collections import Counter, defaultdict
from urllib.parse import urlparse


@dataclass
class LogEntry:
    """A single log entry."""
    ip: str
    timestamp: str
    method: str
    path: str
    status: int
    size: int = 0
    user_agent: str = ""
    referer: str = ""
    response_time: float = None

    @property
    def is_bot(self) -> bool:
        bots = ["googlebot", "bingbot", "slurp", "duckduckbot", "baiduspider", "yandexbot", "facebookexternalhit", "twitterbot"]
        ua_lower = self.user_agent.lower()
        return any(bot in ua_lower for bot in bots)

    @property
    def is_googlebot(self) -> bool:
        return "googlebot" in self.user_agent.lower()

    @property
    def is_error(self) -> bool:
        return self.status >= 400

    @property
    def is_404(self) -> bool:
        return self.status == 404

    @property
    def is_5xx(self) -> bool:
        return self.status >= 500

    @property
    def is_redirect(self) -> bool:
        return self.status in [301, 302, 307, 308]


class LogParser:
    """Parse various log formats."""

    @staticmethod
    def parse_combined_log(line: str) -> LogEntry | None:
        """Parse Apache/Nginx combined log format."""
        # Pattern: IP - - [timestamp] "METHOD path HTTP/x.x" status size "referer" "user-agent"
        pattern = r'(\S+)\s+\S+\s+\S+\s+\[([^\]]+)\]\s+"(\S+)\s+(\S+)\s+[^"]+"\s+(\d+)\s+(\d+)\s+"([^"]*)"\s+"([^"]*)"'
        match = re.match(pattern, line)
        if not match:
            return None

        ip, timestamp, method, path, status, size, referer, ua = match.groups()
        return LogEntry(
            ip=ip,
            timestamp=timestamp,
            method=method,
            path=path,
            status=int(status),
            size=int(size),
            referer=referer,
            user_agent=ua
        )

    @staticmethod
    def parse_json_log(line: str) -> LogEntry | None:
        """Parse JSON log format."""
        import json
        try:
            data = json.loads(line)
            return LogEntry(
                ip=data.get("remote_addr", ""),
                timestamp=data.get("time", ""),
                method=data.get("method", ""),
                path=data.get("uri", ""),
                status=data.get("status", 0),
                size=data.get("bytes_sent", 0),
                user_agent=data.get("http_user_agent", ""),
                referer=data.get("http_referer", ""),
                response_time=data.get("request_time", None)
            )
        except json.JSONDecodeError:
            return None


class LogAnalyzer:
    """Analyze server logs for SEO insights."""

    @staticmethod
    def analyze_crawl_patterns(entries: list[LogEntry]) -> dict:
        """Analyze bot crawl patterns."""
        bot_entries = [e for e in entries if e.is_bot]
        googlebot_entries = [e for e in entries if e.is_googlebot]

        # Crawl frequency by path
        path_counts = Counter(e.path for e in bot_entries)
        google_path_counts = Counter(e.path for e in googlebot_entries)

        # Status code distribution for bots
        bot_status = Counter(e.status for e in bot_entries)
        google_status = Counter(e.status for e in googlebot_entries)

        return {
            "total_requests": len(entries),
            "bot_requests": len(bot_entries),
            "googlebot_requests": len(googlebot_entries),
            "bot_percentage": round(len(bot_entries) / len(entries) * 100, 2) if entries else 0,
            "top_crawled_paths": path_counts.most_common(20),
            "top_googlebot_paths": google_path_counts.most_common(20),
            "bot_status_codes": dict(bot_status.most_common()),
            "googlebot_status_codes": dict(google_status.most_common()),
        }

    @staticmethod
    def analyze_errors(entries: list[LogEntry]) -> dict:
        """Analyze error patterns."""
        errors = [e for e in entries if e.is_error]
        not_found = [e for e in entries if e.is_404]
        server_errors = [e for e in entries if e.is_5xx]

        # 404 analysis
        not_found_paths = Counter(e.path for e in not_found)
        not_found_bots = Counter(e.user_agent.split("/")[0] for e in not_found if e.is_bot)

        # 5xx analysis
        server_error_paths = Counter(e.path for e in server_errors)

        return {
            "total_errors": len(errors),
            "404_count": len(not_found),
            "5xx_count": len(server_errors),
            "top_404_paths": not_found_paths.most_common(20),
            "404_by_bot": not_found_bots.most_common(10),
            "top_5xx_paths": server_error_paths.most_common(10),
        }

    @staticmethod
    def analyze_redirects(entries: list[LogEntry]) -> dict:
        """Analyze redirect patterns."""
        redirects = [e for e in entries if e.is_redirect]
        redirect_status = Counter(e.status for e in redirects)
        redirect_paths = Counter(e.path for e in redirects)

        return {
            "total_redirects": len(redirects),
            "status_codes": dict(redirect_status.most_common()),
            "top_redirect_paths": redirect_paths.most_common(20),
        }

    @staticmethod
    def analyze_response_times(entries: list[LogEntry]) -> dict:
        """Analyze response time distribution."""
        times = [e.response_time for e in entries if e.response_time is not None]
        if not times:
            return {"message": "No response time data"}

        times.sort()
        return {
            "count": len(times),
            "min": round(times[0], 3),
            "max": round(times[-1], 3),
            "avg": round(sum(times) / len(times), 3),
            "p50": round(times[len(times) // 2], 3),
            "p95": round(times[int(len(times) * 0.95)], 3),
            "p99": round(times[int(len(times) * 0.99)], 3),
        }

    @staticmethod
    def analyze_traffic_sources(entries: list[LogEntry]) -> dict:
        """Analyze traffic sources."""
        sources = defaultdict(int)
        for e in entries:
            if e.referer:
                domain = urlparse(e.referer).netloc
                sources[domain] += 1
            else:
                sources["direct"] += 1

        return dict(sorted(sources.items(), key=lambda x: x[1], reverse=True)[:20])

    @staticmethod
    def identify_crawl_issues(entries: list[LogEntry]) -> list[dict]:
        """Identify potential crawl issues."""
        issues = []

        # Check for 404s being crawled
        not_found = [e for e in entries if e.is_404 and e.is_bot]
        if not_found:
            paths = Counter(e.path for e in not_found)
            issues.append({
                "severity": "high",
                "type": "bot_404s",
                "issue": f"Bots hitting {len(not_found)} 404 pages",
                "top_paths": paths.most_common(10),
                "fix": "Fix broken links or add redirects"
            })

        # Check for redirect chains
        redirects = [e for e in entries if e.is_redirect]
        if len(redirects) > len(entries) * 0.1:
            issues.append({
                "severity": "medium",
                "type": "high_redirects",
                "issue": f"High redirect rate: {len(redirects)} ({len(redirects)/len(entries)*100:.1f}%)",
                "fix": "Reduce redirect chains, update internal links"
            })

        # Check for slow responses to bots
        bot_entries = [e for e in entries if e.is_bot and e.response_time]
        slow_bots = [e for e in bot_entries if e.response_time and e.response_time > 2.0]
        if slow_bots:
            issues.append({
                "severity": "medium",
                "type": "slow_bot_responses",
                "issue": f"{len(slow_bots)} slow responses to bots (>2s)",
                "fix": "Optimize server response time for crawlers"
            })

        return issues

    @staticmethod
    def generate_seo_report(entries: list[LogEntry]) -> dict:
        """Generate comprehensive SEO report from logs."""
        return {
            "summary": {
                "total_requests": len(entries),
                "unique_ips": len(set(e.ip for e in entries)),
                "date_range": {
                    "first": entries[0].timestamp if entries else None,
                    "last": entries[-1].timestamp if entries else None,
                }
            },
            "crawl_analysis": LogAnalyzer.analyze_crawl_patterns(entries),
            "error_analysis": LogAnalyzer.analyze_errors(entries),
            "redirect_analysis": LogAnalyzer.analyze_redirects(entries),
            "response_times": LogAnalyzer.analyze_response_times(entries),
            "traffic_sources": LogAnalyzer.analyze_traffic_sources(entries),
            "issues": LogAnalyzer.identify_crawl_issues(entries),
        }
