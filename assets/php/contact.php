<?php
header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode([
        'success' => false,
        'message' => 'Habka dirista fariinta lama oggola.'
    ]);
    exit;
}

$name = trim($_POST['name'] ?? '');
$email = trim($_POST['email'] ?? '');
$message = trim($_POST['message'] ?? '');

if ($name === '' || $email === '' || $message === '') {
    echo json_encode([
        'success' => false,
        'message' => 'Fadlan buuxi dhammaan meelaha bannaan.'
    ]);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode([
        'success' => false,
        'message' => 'Fadlan geli email sax ah.'
    ]);
    exit;
}

// Xogta oo la nadiifiyay si looga hortago XSS / HTML injection
$safeName = htmlspecialchars($name, ENT_QUOTES, 'UTF-8');
$safeEmail = htmlspecialchars($email, ENT_QUOTES, 'UTF-8');
$safeMessage = htmlspecialchars($message, ENT_QUOTES, 'UTF-8');

// Kaydinta fariinta gudaha faylka messages.txt (ama waxaad ku beddeli kartaa MySQL/mail())
$logEntry = "==============================\n"
    . "Taariikhda: " . date('Y-m-d H:i:s') . "\n"
    . "Magaca: " . $safeName . "\n"
    . "Email: " . $safeEmail . "\n"
    . "Fariinta: " . $safeMessage . "\n\n";

$logFile = __DIR__ . '/messages.txt';
$saved = file_put_contents($logFile, $logEntry, FILE_APPEND | LOCK_EX);

if ($saved !== false) {
    echo json_encode([
        'success' => true,
        'message' => 'Mahadsanid! Fariintaada si guul leh ayaa loo diray.'
    ]);
} else {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Khalad ayaa dhacay markii fariinta la kaydinayay.'
    ]);
}