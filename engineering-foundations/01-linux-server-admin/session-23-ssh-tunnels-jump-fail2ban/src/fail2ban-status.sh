#!/usr/bin/env bash
# fail2ban inspection — inside ef-vm.
set -u
command -v fail2ban-client >/dev/null || { echo "fail2ban not installed"; exit 0; }
fail2ban-client status
fail2ban-client status sshd
fail2ban-client banned
