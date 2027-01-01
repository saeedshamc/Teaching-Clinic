<?php
// Session 10 — FastCGI lab app: echoes server vars + handles POST.
header('Content-Type: application/json');

$out = [
    'php' => PHP_VERSION,
    'sapi' => php_sapi_name(),
    'method' => $_SERVER['REQUEST_METHOD'],
    'uri' => $_SERVER['REQUEST_URI'],
    'host' => $_SERVER['HTTP_HOST'] ?? null,
    'xff' => $_SERVER['HTTP_X_FORWARDED_FOR'] ?? null,
    'server_software' => $_SERVER['SERVER_SOFTWARE'] ?? null,
];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $out['body'] = file_get_contents('php://input');
}

echo json_encode($out, JSON_PRETTY_PRINT), "\n";
