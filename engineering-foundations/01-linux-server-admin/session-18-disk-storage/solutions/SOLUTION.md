# راه‌حل تمرین‌های جلسهٔ ۱۸

## آسان
```bash
cd src && python -m pytest test_diskreport.py -v   # 4 passed
# ef-lab:
bash /workspace/disk-inspect.sh | head -40
```

## متوسط
```bash
apt-get install -y ncdu && ncdu /tmp/ef-fixture
# sparse file:
truncate -s 10G /tmp/sparse.img
df -h /tmp    # فضای filesystem عوض نمی‌شود
du -h /tmp/sparse.img   # du هم کم نشان می‌دهد (blocks allocated)
ls -lh /tmp/sparse.img  # apparent size = 10G
```

## سخت
LVM در ef-vm (با دیسک اضافه یا loop device):
```bash
losetup -fP /path/to/disk.img   # یا از disk واقعی
pvcreate /dev/loop0
vgcreate vg0 /dev/loop0
lvcreate -L 1G -n test vg0
mkfs.ext4 /dev/vg0/test
mount /dev/vg0/test /mnt
blkid /dev/vg0/test   # UUID برای fstab
```
