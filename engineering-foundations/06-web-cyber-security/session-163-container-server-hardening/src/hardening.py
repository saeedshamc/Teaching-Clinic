"""Container and server hardening configuration and auditing."""
import json, re, os
from dataclasses import dataclass, field
from enum import Enum

class HardeningLevel(Enum):
    BASIC = "basic"
    INTERMEDIATE = "intermediate"
    ADVANCED = "advanced"
    PARANOID = "paranoid"

@dataclass
class ContainerConfig:
    """Docker container security configuration."""
    image: str
    user: str = "nonroot"  # Run as non-root
    read_only_rootfs: bool = True
    no_new_privileges: bool = True
    cap_drop_all: bool = True
    cap_add: list[str] = field(default_factory=list)
    security_opt: list[str] = field(default_factory=lambda: ["no-new-privileges:true"])
    resources: dict = field(default_factory=lambda: {
        "memory": "512m",
        "cpu": "1.0",
        "pids_limit": 100,
    })
    tmpfs: list[str] = field(default_factory=lambda: ["/tmp:noexec,nosuid,size=100m"])
    healthcheck: dict = field(default_factory=dict)

    def generate_dockerfile(self) -> str:
        """Generate hardened Dockerfile."""
        lines = [
            f"FROM {self.image}",
            "",
            "# Security: non-root user",
            f"USER {self.user}",
            "",
            "# Security: minimal attack surface",
            "RUN rm -rf /var/lib/apt/lists/* /tmp/* /var/tmp/*",
        ]
        if self.read_only_rootfs:
            lines.append("# read_only_rootfs enabled at runtime")
        return "\n".join(lines)

    def generate_run_command(self) -> str:
        """Generate hardened docker run command."""
        cmd = f"docker run --rm"
        if self.user != "root":
            cmd += f" --user {self.user}"
        if self.read_only_rootfs:
            cmd += " --read-only"
        if self.no_new_privileges:
            cmd += " --security-opt no-new-privileges:true"
        if self.cap_drop_all:
            cmd += " --cap-drop ALL"
        for cap in self.cap_add:
            cmd += f" --cap-add {cap}"
        cmd += f" --memory {self.resources.get('memory', '512m')}"
        cmd += f" --cpus {self.resources.get('cpu', '1.0')}"
        cmd += f" --pids-limit {self.resources.get('pids_limit', 100)}"
        for tmp in self.tmpfs:
            cmd += f" --tmpfs {tmp}"
        cmd += f" {self.image}"
        return cmd

class ServerHardening:
    """Linux server hardening checklist and audit."""

    CHECKLIST = {
        "basic": [
            "Disable root login (PermitRootLogin no)",
            "Use SSH keys only (PasswordAuthentication no)",
            "Change default SSH port (optional)",
            "Enable firewall (ufw/nftables)",
            "Keep system updated (unattended-upgrades)",
            "Disable unused services",
            "Set strong password policy",
        ],
        "intermediate": [
            "Fail2ban for SSH brute force",
            "Auditd for system call monitoring",
            "AppArmor/SELinux enforcement",
            "Kernel hardening (sysctl)",
            "Log aggregation (rsyslog → remote)",
            "Regular security updates",
            "Backup encryption",
        ],
        "advanced": [
            "Two-factor authentication for SSH",
            "Network segmentation",
            "Intrusion detection (OSSEC/Wazuh)",
            "File integrity monitoring (AIDE)",
            "Container runtime security (Falco)",
            "Secrets management (Vault)",
            "Penetration testing",
        ],
        "paranoid": [
            "Read-only root filesystem",
            "No shell access for service accounts",
            "Ephemeral infrastructure (immutable)",
            "Zero-trust networking",
            "Hardware security modules (HSM)",
            "Air-gapped backups",
        ],
    }

    @staticmethod
    def get_checklist(level: HardeningLevel) -> list[str]:
        """Get hardening checklist for level."""
        return ServerHardening.CHECKLIST.get(level.value, ServerHardening.CHECKLIST["basic"])

    @staticmethod
    def audit_ssh_config(config_text: str) -> list[dict]:
        """Audit SSH configuration for security issues."""
        issues = []
        checks = {
            "PermitRootLogin": ("no", "high", "Root login should be disabled"),
            "PasswordAuthentication": ("no", "high", "Password auth should be disabled"),
            "PubkeyAuthentication": ("yes", "info", "Public key auth should be enabled"),
            "MaxAuthTries": ("3", "medium", "Max auth tries should be low"),
            "X11Forwarding": ("no", "low", "X11 forwarding should be disabled"),
            "AllowTcpForwarding": ("no", "low", "TCP forwarding should be disabled if not needed"),
        }
        for directive, (expected, severity, msg) in checks.items():
            pattern = rf"^\s*{directive}\s+(\S+)"
            match = re.search(pattern, config_text, re.MULTILINE | re.IGNORECASE)
            if not match:
                # Check if commented out
                if re.search(rf"^\s*#\s*{directive}", config_text, re.MULTILINE | re.IGNORECASE):
                    issues.append({"directive": directive, "status": "commented", "severity": severity,
                                   "message": f"{directive} is commented out — {msg}"})
                else:
                    issues.append({"directive": directive, "status": "missing", "severity": severity,
                                   "message": f"{directive} not set — {msg}"})
            elif match.group(1).lower() != expected.lower():
                issues.append({"directive": directive, "status": "insecure",
                               "value": match.group(1), "severity": severity,
                               "message": f"{directive}={match.group(1)} — {msg}"})
        return issues

    @staticmethod
    def audit_sysctl(config_text: str) -> list[dict]:
        """Audit sysctl kernel parameters."""
        issues = []
        checks = {
            "net.ipv4.ip_forward": ("0", "high", "IP forwarding should be disabled unless routing"),
            "net.ipv4.conf.all.rp_filter": ("1", "medium", "Reverse path filtering should be enabled"),
            "net.ipv4.conf.all.accept_redirects": ("0", "medium", "ICMP redirects should be disabled"),
            "net.ipv4.conf.all.send_redirects": ("0", "low", "Send redirects should be disabled"),
            "net.ipv4.tcp_syncookies": ("1", "medium", "TCP SYN cookies should be enabled"),
            "kernel.randomize_va_space": ("2", "high", "ASLR should be fully enabled"),
            "fs.protected_hardlinks": ("1", "medium", "Protected hardlinks should be enabled"),
            "fs.protected_symlinks": ("1", "medium", "Protected symlinks should be enabled"),
        }
        for param, (expected, severity, msg) in checks.items():
            pattern = rf"^\s*{re.escape(param)}\s*=\s*(\d+)"
            match = re.search(pattern, config_text)
            if not match:
                issues.append({"param": param, "status": "missing", "severity": severity,
                               "message": f"{param} not set — {msg}"})
            elif match.group(1) != expected:
                issues.append({"param": param, "status": "insecure", "value": match.group(1),
                               "severity": severity, "message": f"{param}={match.group(1)} — {msg}"})
        return issues

class ContainerAuditor:
    """Audit Docker/container configurations."""

    @staticmethod
    def audit_dockerfile(dockerfile_content: str) -> list[dict]:
        """Audit Dockerfile for security issues."""
        issues = []
        # Check for root user
        if re.search(r"^\s*USER\s+root", dockerfile_content, re.MULTILINE | re.IGNORECASE):
            issues.append({"issue": "running as root", "severity": "high",
                           "line": "USER root", "fix": "Use non-root user"})
        # Check for secrets in ENV
        if re.search(r"(?i)(password|secret|key|token)\s*=", dockerfile_content):
            issues.append({"issue": "secret in ENV", "severity": "critical",
                           "fix": "Use secrets management, not ENV vars"})
        # Check for ADD vs COPY
        if re.search(r"^\s*ADD\s+http", dockerfile_content, re.MULTILINE | re.IGNORECASE):
            issues.append({"issue": "ADD with URL", "severity": "medium",
                           "fix": "Use COPY instead of ADD for URLs"})
        # Check for latest tag
        if re.search(r":latest", dockerfile_content):
            issues.append({"issue": "using :latest tag", "severity": "medium",
                           "fix": "Pin specific version"})
        # Check for apt-get without cleanup
        if "apt-get" in dockerfile_content and "rm -rf /var/lib/apt/lists" not in dockerfile_content:
            issues.append({"issue": "apt cache not cleaned", "severity": "low",
                           "fix": "Add RUN rm -rf /var/lib/apt/lists/*"})
        return issues

    @staticmethod
    def audit_compose(compose_content: str) -> list[dict]:
        """Audit docker-compose for security issues."""
        issues = []
        if "privileged: true" in compose_content or "--privileged" in compose_content:
            issues.append({"issue": "privileged container", "severity": "critical",
                           "fix": "Remove privileged mode"})
        if "network_mode: host" in compose_content:
            issues.append({"issue": "host network mode", "severity": "high",
                           "fix": "Use bridge network"})
        if re.search(r"/etc|/var/run/docker", compose_content):
            issues.append({"issue": "sensitive volume mount", "severity": "high",
                           "fix": "Review volume mounts"})
        if re.search(r"(?i)(password|secret|key|token)\s*[:=]", compose_content):
            issues.append({"issue": "secret in environment", "severity": "critical",
                           "fix": "Use Docker secrets or env_file"})
        return issues
