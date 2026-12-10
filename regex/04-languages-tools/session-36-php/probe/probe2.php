<?php
$in = 'ab 12';
$pattern = '/(?<w>[a-z]+)/';
$reps = ['[$1]', '[${1}]', '[\\1]', '[$<w>]', '[${w}]', '[\\g<w>]', '[\\g<1>]'];
foreach ($reps as $rep) {
    echo $rep . ' → ' . preg_replace($pattern, $rep, $in) . PHP_EOL;
}
echo 'x flag at start: ' . preg_match('/(?x) a b+ /', 'abb') . PHP_EOL;
echo 'x flag mid: ' . preg_match('/ (?x) a b+ /', 'abb') . PHP_EOL;
