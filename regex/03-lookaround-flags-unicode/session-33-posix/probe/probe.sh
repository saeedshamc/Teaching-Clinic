#!/usr/bin/env bash
# بررسی واقعی BRE و ERE با grep، sed و awk.
set -u

echo "=== grep -E: ERE ==="
printf 'cat\ndog\ncow\n' | grep -E '^(cat|dog)$'

echo "=== grep: BRE با \\| ==="
printf 'cat\ndog\ncow\n' | grep '^\(cat\|dog\)$'

echo "=== grep -E: بازه ==="
printf '1\n12\n12345\n' | grep -E '^[0-9]{2,4}$'

echo "=== grep: نقطه در BRE یک کاراکتر است ==="
printf 'a.b\naxb\n' | grep 'a.b'

echo "=== sed: حذف رقم ==="
printf 'a1b22\n' | sed 's/[0-9]//g'

echo "=== sed -E: جایگزینی گروه ==="
printf 'ab12\n' | sed -E 's/([a-z]+)([0-9]+)/\2-\1/'

echo "=== awk: میدان دوم ==="
printf 'a,b,c\n' | awk -F, '{print $2}'

echo "=== POSIX bracket class ==="
printf 'abc\nab1\n' | grep -E '^[[:alpha:]]+$'

echo "=== grep -E یکسان با ERE ==="
printf 'colr\ncolor\ncolour\n' | grep -E '^colou?r$'
