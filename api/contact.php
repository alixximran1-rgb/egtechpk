<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
    exit;
}

$raw = file_get_contents('php://input');
if ($raw === false || strlen($raw) > 20000) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Invalid payload']);
    exit;
}

$data = json_decode($raw, true);
if (!is_array($data)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Malformed JSON']);
    exit;
}

// Honeypot anti-spam trap
if (!empty($data['website'] ?? '')) {
    echo json_encode(['ok' => true]);
    exit;
}

$cleanLine = static function (string $val, int $maxLen = 200): string {
    $val = str_replace(["\r", "\n", "\0"], ' ', trim($val));
    return mb_substr($val, 0, $maxLen);
};

$name = $cleanLine((string) ($data['name'] ?? ''), 120);
$email = $cleanLine((string) ($data['email'] ?? ''), 160);
$company = $cleanLine((string) ($data['company'] ?? ''), 120);
$budget = $cleanLine((string) ($data['budget'] ?? 'Not specified'), 60);
$brief = mb_substr(trim((string) ($data['brief'] ?? '')), 0, 4000);
$services = is_array($data['services'] ?? null)
    ? array_map(static fn($s) => $cleanLine((string) $s, 60), array_slice($data['services'], 0, 8))
    : [];

if ($name === '' || $brief === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => 'Valid name, email, and project brief are required.']);
    exit;
}

// Persist local lead backup outside public HTML reach (.htaccess blocks /storage/)
$storageDir = dirname(__DIR__) . DIRECTORY_SEPARATOR . 'storage';
if (!is_dir($storageDir)) {
    @mkdir($storageDir, 0750, true);
}
$record = [
    'received_at' => gmdate('c'),
    'name' => $name,
    'email' => $email,
    'company' => $company,
    'services' => $services,
    'budget' => $budget,
    'brief' => $brief,
    'ip' => $_SERVER['REMOTE_ADDR'] ?? '',
];
$logged = @file_put_contents(
    $storageDir . DIRECTORY_SEPARATOR . 'leads.jsonl',
    json_encode($record, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) . "\n",
    FILE_APPEND | LOCK_EX
) !== false;

$to = 'hello@egtechpk.com';
$subject = 'New Project Brief from ' . $name . ' (' . $budget . ')';
$servicesList = count($services) > 0 ? implode(', ', $services) : 'Not specified';

$body = "New website inquiry received from egtechpk.com\n"
    . "--------------------------------------------------\n"
    . "Name:     {$name}\n"
    . "Email:    {$email}\n"
    . "Company:  " . ($company !== '' ? $company : 'N/A') . "\n"
    . "Services: {$servicesList}\n"
    . "Budget:   {$budget}\n\n"
    . "Project Brief:\n{$brief}\n";

$headers = [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'From: EG Tech Website <hello@egtechpk.com>',
    'Reply-To: ' . $email,
    'X-Mailer: PHP/' . phpversion(),
];

$sent = @mail($to, $subject, $body, implode("\r\n", $headers));

if (!$sent && !$logged) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'Server mail delivery failed.']);
    exit;
}

echo json_encode(['ok' => true]);
