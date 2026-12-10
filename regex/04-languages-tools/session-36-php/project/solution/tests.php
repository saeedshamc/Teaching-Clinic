<?php
// تست پروژهٔ جلسهٔ ۳۶

declare(strict_types=1);

require __DIR__ . '/form.php';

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

check('clean_phone', clean_phone('021-1234') === '0211234');
check('clean_phone خالی', clean_phone('---') === '');
check('normalize_digits فارسی', normalize_digits('۱۲۳') === '123');
check('normalize_digits عربی', normalize_digits('١٢٣') === '123');
check('mask_digits', mask_digits('a1b22') === ['text' => 'a#b##', 'count' => 3]);
check('mask_digits بدون رقم', mask_digits('abc') === ['text' => 'abc', 'count' => 0]);
check('escape_and_match', escape_and_match('a.b', 'a.b'));
check('escape_and_match منفی', escape_and_match('a.b', 'axb') === false);
check('escape_and_match +', escape_and_match('a+b', 'a+b'));
check('split_fields ۲', split_fields('a,b,c', 2) === ['a', 'b,c']);
check('split_fields ۱', split_fields('a,b,c', 1) === ['a,b,c']);
check('has_word', has_word('12 ab'));
check('has_word منفی', has_word('12') === false);

echo "PHP {$pass} passed, {$fail} failed" . PHP_EOL;
exit($fail === 0 ? 0 : 1);
