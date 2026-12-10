<?php
// خروجی واقعی جلسهٔ ۳۶

declare(strict_types=1);

require __DIR__ . '/patterns.php';

function show(string $label, $value): void
{
    echo $label . ' → ' . str_replace("\n", '\n', var_export($value, true)) . PHP_EOL;
}

echo 'PHP ' . PHP_VERSION . ' / PCRE ' . PCRE_VERSION . PHP_EOL;
echo '=== الگوها ===' . PHP_EOL;
foreach (CASES as $i => $case) {
    $n = $i + 1;
    echo "[$n] {$case['name']}: {$case['pattern']}" . PHP_EOL;
    foreach ($case['positives'] as $value) {
        echo "    ✓ {$value} → " . preg_match($case['pattern'], $value) . PHP_EOL;
    }
    foreach ($case['negatives'] as $value) {
        echo "    ✗ {$value} → " . preg_match($case['pattern'], $value) . PHP_EOL;
    }
    echo "    نکته: {$case['note']}" . PHP_EOL;
}

echo '=== توابع ===' . PHP_EOL;
show('match_all', match_all('/\d+/', 'a1b22'));
show('double_digits', double_digits('a1b2'));
show('bracket_word', bracket_word('ab 12'));
show('split_limit 2', split_limit('a,b,c', 2));
show('split_limit 1', split_limit('a,b,c', 1));
show('escape_literal', escape_literal('a.b'));
show('has_unicode_digit ۱۲۳', has_unicode_digit('۱۲۳'));

echo '=== رفتار PCRE ===' . PHP_EOL;
show('(?<=a+)b روی aab', @preg_match('/(?<=a+)b/', 'aab'));
show('preg_last_error_msg', preg_last_error_msg());
show('(?<=a{1,3})b روی aab', preg_match('/(?<=a{1,3})b/', 'aab'));
show('a++b روی aaab', preg_match('/a++b/', 'aaab'));
show('(?x) در ابتدا', preg_match('/(?x) a b+ /', 'abb'));
show('(?x) در میان', preg_match('/ (?x) a b+ /', 'abb'));
show('جایگزینی $1', preg_replace('/(?<w>[a-z]+)/', '[$1]', 'ab 12'));
show('جایگزینی $<w>', preg_replace('/(?<w>[a-z]+)/', '[$<w>]', 'ab 12'));
show('preg_split با گروه', preg_split('/(\d+)/', 'a1b', -1, PREG_SPLIT_DELIM_CAPTURE));
show('الگوی خراب', @preg_match('/a(/', 'a'));
