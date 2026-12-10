<?php
// پاک‌سازی دادهٔ فرم

declare(strict_types=1);

const PERSIAN = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
const ARABIC = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
const LATIN = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

function text(string $value): string
{
    return $value;
}

function clean_phone(string $value): string
{
    return preg_replace('/\D+/', '', text($value));
}

function normalize_digits(string $value): string
{
    $out = str_replace(PERSIAN, LATIN, text($value));
    return str_replace(ARABIC, LATIN, $out);
}

function mask_digits(string $value): array
{
    $count = preg_match_all('/\d/', text($value));
    return ['text' => preg_replace('/\d/', '#', text($value)), 'count' => $count];
}

function escape_and_match(string $value, string $candidate): bool
{
    return preg_match('/^' . preg_quote(text($value), '/') . '$/', text($candidate)) === 1;
}

function split_fields(string $value, int $limit): array
{
    return preg_split('/,/', text($value), $limit);
}

function has_word(string $value): bool
{
    return preg_match('/[A-Za-z]+/', text($value)) === 1;
}
