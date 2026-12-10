<?php
// جلسهٔ ۳۶: PCRE در PHP

declare(strict_types=1);

const CASES = [
    ['name' => 'رقم یونیکد', 'pattern' => '/^\d+$/u', 'positives' => ['۱۲۳'], 'negatives' => ['abc'],
     'note' => 'با u، \d رقم یونیکد را هم می‌گیرد.'],
    ['name' => 'شمارهٔ تلفن', 'pattern' => '/^(?<area>\d{3})-(?<num>\d{4})$/',
     'positives' => ['021-1234'], 'negatives' => ['21-1234'], 'note' => 'گروه نام‌دار با (?<name>).'],
    ['name' => 'تملک', 'pattern' => '/^a++b$/', 'positives' => ['aaab'], 'negatives' => ['b'],
     'note' => 'a++ نمی‌تواند به عقب برگردد.'],
    ['name' => 'lookbehind ثابت', 'pattern' => '/(?<=ab)c/', 'positives' => ['abc'], 'negatives' => ['ac'],
     'note' => 'PCRE فقط lookbehind با طول محدود را می‌پذیرد.'],
    ['name' => 'الگوی x', 'pattern' => '/(?x) ^ \d{4} - \d{2} $ /', 'positives' => ['2026-12'],
     'negatives' => ['2026-1'], 'note' => 'x فاصله و خط را نادیده می‌گیرد.'],
    ['name' => 'رنگ هگزا', 'pattern' => '/#(?:[0-9a-f]{6})/', 'positives' => ['#a1b2c3'], 'negatives' => ['#a1b2c'],
     'note' => 'گروه غیرگرفتن برای تجمع.'],
];

function text(string $value): string
{
    return $value;
}

/** همهٔ تطابق‌ها. */
function match_all(string $pattern, string $value): array
{
    preg_match_all($pattern, text($value), $m);
    return $m[0];
}

/** هر رقم را دو برابر کن. */
function double_digits(string $value): string
{
    return preg_replace_callback('/\d/', fn (array $m): string => (string) ((int) $m[0] * 2), text($value));
}

/** جایگزینی با گروه نام‌دار از راه شماره. */
function bracket_word(string $value): string
{
    return preg_replace('/(?<w>[a-z]+)/', '[$1]', text($value), 1);
}

/** برش با حد. */
function split_limit(string $value, int $limit): array
{
    return preg_split('/,/', text($value), $limit);
}

/** escape برای گذاشتن در الگو. */
function escape_literal(string $value): string
{
    return preg_quote(text($value), '/');
}

/** آیا رقم یونیکد دارد؟ */
function has_unicode_digit(string $value): bool
{
    return preg_match('/\d/u', text($value)) === 1;
}
