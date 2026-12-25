# راه‌حل تمرین‌های جلسهٔ ۴

## آسان
```bash
docker exec -it ef-lab bash
bash /workspace/shell-drills.sh
man ls    # /FILE OPERAND را search کنید
```

## متوسط
```bash
echo "one" > f.txt && echo "two" >> f.txt && cat f.txt
ps aux | grep bash   # stdout ps وارد grep می‌شود
```

## سخت
```bash
echo "alias ll='ls -la'" >> ~/.bashrc && source ~/.bashrc
# set -x: trace هر دستور | set -e: exit on error | set -u: error on unset var
```
