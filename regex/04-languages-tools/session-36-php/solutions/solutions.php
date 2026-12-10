<?php
// پاسخ تمرین‌های جلسهٔ ۳۶

declare(strict_types=1);

function text(string $value): string
{
    return $value;
}

function match_all(string $pattern, string $value): array
{
    preg_match_all($pattern, text($value), $m);
    return $m[0];
}

function double_digits(string $value): string
{
    return preg_replace_callback('/\d/', fn (array $m): string => (string) ((int) $m[0] * 2), text($value));
}

function bracket_word(string $value): string
{
    return preg_replace('/(?<w>[a-z]+)/', '[$1]', text($value), 1);
}

function split_limit(string $value, int $limit): array
{
    return preg_split('/,/', text($value), $limit);
}

function escape_literal(string $value): string
{
    return preg_quote(text($value), '/');
}

function has_unicode_digit(string $value): bool
{
    return preg_match('/\d/u', text($value)) === 1;
}
