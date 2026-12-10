<?php
// تست‌های جلسهٔ ۳۶

declare(strict_types=1);

require __DIR__ . '/patterns.php';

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

check('شش الگو', count(CASES) === 6);

foreach (CASES as $i => $case) {
    foreach ($case['positives'] as $value) {
        check("مثبت $i: $value", preg_match($case['pattern'], $value) === 1);
    }
    foreach ($case['negatives'] as $value) {
        check("منفی $i: $value", preg_match($case['pattern'], $value) === 0);
    }
}

check('match_all', match_all('/\d+/', 'a1b22') === ['1', '22']);
check('match_all خالی', match_all('/\d+/', 'abc') === []);
check('double_digits', double_digits('a1b2') === 'a2b4');
check('double_digits بدون رقم', double_digits('abc') === 'abc');
check('bracket_word', bracket_word('ab 12') === '[ab] 12');
check('split_limit ۲', split_limit('a,b,c', 2) === ['a', 'b,c']);
check('split_limit ۱', split_limit('a,b,c', 1) === ['a,b,c']);
check('escape_literal', preg_match('/^' . escape_literal('a.b') . '$/', 'a.b') === 1);
check('escape_literal منفی', preg_match('/^' . escape_literal('a.b') . '$/', 'axb') === 0);
check('رقم فارسی با u', has_unicode_digit('۱۲۳') === true);
check('رقم فارسی بدون u', preg_match('/\d/', '۱۲۳') === 0);
check('lookbehind ثابت', preg_match('/(?<=ab)c/', 'abc') === 1);
check('lookbehind متغیر خطا', @preg_match('/(?<=a+)b/', 'aab') === false);
check('lookbehind محدود', preg_match('/(?<=a{1,3})b/', 'aab') === 1);
check('تملک', preg_match('/^a++b$/', 'aaab') === 1);
check('x فقط در ابتدا', preg_match('/(?x) a b+ /', 'abb') === 1);
check('x در میان کار نمی‌کند', preg_match('/ (?x) a b+ /', 'abb') === 0);
check('جایگزینی $<w> کار نمی‌کند', preg_replace('/(?<w>[a-z]+)/', '[$<w>]', 'ab') === '[$<w>]');
check('preg_split با گروه', preg_split('/(\d+)/', 'a1b', -1, PREG_SPLIT_DELIM_CAPTURE) === ['a', '1', 'b']);

echo "PHP {$pass} passed, {$fail} failed" . PHP_EOL;
exit($fail === 0 ? 0 : 1);
