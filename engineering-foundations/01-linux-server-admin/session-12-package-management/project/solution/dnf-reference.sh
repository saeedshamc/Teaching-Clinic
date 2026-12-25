#!/usr/bin/env bash
# dnf (Fedora/RHEL) equivalents — documentation script, not executed on Debian.
cat <<'TXT'
apt-get update          -> dnf check-update / dnf makecache
dnf install nginx       -> apt-get install nginx
apt-get remove pkg      -> dnf remove pkg
dpkg -l pkg             -> rpm -qa | grep pkg
dpkg -L pkg             -> rpm -ql pkg
apt-cache policy pkg    -> dnf info pkg
apt-mark hold pkg       -> dnf versionlock add pkg
TXT
