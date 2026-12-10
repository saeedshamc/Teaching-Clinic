<?php
// جلسهٔ ۳۶: PCRE در PHP — probe واقعی

function show(string $label, $value): void
{
    echo $label . ' → ' . str_replace("\n", '\n', var_export($value, true)) . PHP_EOL;
}

echo 'PHP ' . PHP_VERSION . PHP_EOL;
echo 'PCRE ' . PCRE_VERSION . PHP_EOL;

show('preg_match digits', preg_match('/\d+/', 'a12b') === 1);
show('preg_match unicode \d on ۱۲۳', preg_match('/\d+/u', '۱۲۳'));
show('preg_match ASCII \d on ۱۲۳', preg_match('/\d+/', '۱۲۳'));
show('preg_match \p{Nd} on ۱۲۳', preg_match('/\p{Nd}+/u', '۱۲۳'));

$phone = preg_match('/^(?<area>\d{3})-(?<num>\d{4})$/', '021-1234', $m);
show('named groups', $m);
show('preg_replace_callback', preg_replace_callback('/\d/', fn ($x) => (string) ((int) $x[0] * 2), 'a1b2'));
show('preg_replace with ${name}', preg_replace('/(?<w>[a-z]+)/', '[${w}]', 'ab 12'));
show('preg_split limit', preg_split('/,/', 'a,b,c', 2));
show('preg_quote', preg_quote('a.b', '/'));
show('lookbehind fixed', preg_match('/(?<=a)b/', 'ab'));
show('lookbehind variable', preg_match('/(?<=a+)b/', 'aab'));
show('possessive', preg_match('/a++b/', 'aaab'));
show('x flag ignored space', preg_match('/ (?x) a b b /', 'abb'));
show('bad pattern warning', @preg_match('/a(/', 'a'));
show('preg_last_error_msg', preg_last_error_msg());
