<?php
// تست پاسخ‌های جلسهٔ ۳۶

declare(strict_types=1);

require __DIR__ . '/solutions.php';

$pass = 0;
$fail = 0;

function check(string $name, bool $ok): void
{
    global $pass, $fail;
    if ($ok) {
        $pass++;
        return;
    }
    $fail++;
    echo "FAIL: $name" . PHP_EOL;
}

check('match_all', match_all('/\d+/', 'a1b22') === ['1', '22']);
check('match_all خالی', match_all('/\d+/', 'abc') === []);
check('double_digits', double_digits('a1b2') === 'a2b4');
check('double_digits بدون رقم', double_digits('abc') === 'abc');
check('bracket_word', bracket_word('ab 12') === '[ab] 12');
check('bracket_word بدون واژه', bracket_word('12') === '12');
check('split_limit ۲', split_limit('a,b,c', 2) === ['a', 'b,c']);
check('split_limit ۱', split_limit('a,b,c', 1) === ['a,b,c']);
check('escape_literal', preg_match('/^' . escape_literal('a.b') . '$/', 'a.b') === 1);
check('escape_literal منفی', preg_match('/^' . escape_literal('a.b') . '$/', 'axb') === 0);
check('escape_literal +', preg_match('/^' . escape_literal('a+b') . '$/', 'a+b') === 1);
check('رقم فارسی', has_unicode_digit('۱۲۳') === true);
check('بدون رقم', has_unicode_digit('abc') === false);

echo "PHP {$pass} passed, {$fail} failed" . PHP_EOL;
exit($fail === 0 ? 0 : 1);
