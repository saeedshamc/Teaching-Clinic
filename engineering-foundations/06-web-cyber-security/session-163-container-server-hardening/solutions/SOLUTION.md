# راه‌حل‌ها — جلسهٔ ۱۶۳

۱. add userns_remap flag → generate --userns-remap=default.
۲. parse iptables rules → check for default deny + specific allows.
۳. check pod specs for privileged, hostNetwork, hostPID → flag violations.
۴. run checks against CIS controls → generate compliance report.
۵. define syscall rules → monitor → alert on suspicious activity.
۶. parse Terraform/Ansible → check for security best practices.
