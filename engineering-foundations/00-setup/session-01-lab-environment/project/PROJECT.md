# پروژه: Lab Bootstrap

یک lab environment کامل راه‌اندازی کنید:
- `check-lab.sh` سبز (همهٔ ابزارها)
- `ef-lab` container کار می‌کند
- یک VM (Multipass یا VirtualBox) با systemd فعال
- `reset-lab.sh` که lab را پاک و بازسازی می‌کند

## معیار موفقیت
- همهٔ `[OK]` در check-lab
- `docker exec -it ef-lab bash` وارد Ubuntu می‌شود
- `multipass shell ef-vm` (یا معادل) کار می‌کند
