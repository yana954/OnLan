<?php
// OnLan lead endpoint: validates a form submission, then sends it by e-mail
// and to a Telegram chat. Secrets live OUTSIDE the web root, in
// /home/<account>/onlan-config.php (see onlan-config.example.php in the repo).
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function respond(int $code, array $body): void
{
    http_response_code($code);
    echo json_encode($body, JSON_UNESCAPED_UNICODE);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(405, ['ok' => false]);
}

$configFile = dirname($_SERVER['DOCUMENT_ROOT']) . '/onlan-config.php';
$config = is_file($configFile) ? require $configFile : [];
$mailTo = (string)($config['mail_to'] ?? '');
$mailFrom = (string)($config['mail_from'] ?? 'no-reply@onlan.com.ua');
$tgToken = (string)($config['telegram_token'] ?? '');
$tgChat = (string)($config['telegram_chat_id'] ?? '');
if ($mailTo === '' && ($tgToken === '' || $tgChat === '')) {
    respond(500, ['ok' => false, 'error' => 'not_configured']);
}

// Honeypot: real users never fill the hidden "website" field. Pretend success.
if (trim((string)($_POST['website'] ?? '')) !== '') {
    respond(200, ['ok' => true]);
}

// Simple per-IP rate limit: 5 requests per hour.
$ip = (string)($_SERVER['REMOTE_ADDR'] ?? 'unknown');
$rateFile = sys_get_temp_dir() . '/onlan-lead-' . md5($ip);
$hits = [];
if (is_file($rateFile)) {
    $hits = array_filter(array_map('intval', explode(',', (string)file_get_contents($rateFile))), fn ($t) => $t > time() - 3600);
}
if (count($hits) >= 5) {
    respond(429, ['ok' => false, 'error' => 'rate_limited']);
}
$hits[] = time();
file_put_contents($rateFile, implode(',', $hits));

function field(string $key, int $max = 2000): string
{
    $v = trim((string)($_POST[$key] ?? ''));
    $v = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F]/u', '', $v) ?? '';
    return mb_substr($v, 0, $max);
}

$name = field('name', 120);
$phone = field('phone', 40);
$email = field('email', 120);
$company = field('company', 160);
$route = field('route', 200);
$weight = field('weight', 120);
$message = field('message', 3000);
$source = field('source', 80);
$lang = field('lang', 5);

$phoneOk = $phone !== '' && preg_match('/^[+()\d\s-]{7,}$/', $phone) === 1;
$emailOk = $email !== '' && filter_var($email, FILTER_VALIDATE_EMAIL) !== false;
if ($name === '' || (!$phoneOk && !$emailOk) || ($phone !== '' && !$phoneOk) || ($email !== '' && !$emailOk)) {
    respond(422, ['ok' => false, 'error' => 'invalid']);
}

$rows = [
    'Ім’я' => $name, 'Телефон' => $phone, 'Email' => $email, 'Компанія' => $company,
    'Маршрут' => $route, 'Вага / м³' => $weight, 'Повідомлення' => $message,
    'Форма' => $source, 'Мова сайту' => $lang,
];
$lines = [];
foreach ($rows as $label => $value) {
    if ($value !== '') {
        $lines[] = $label . ': ' . $value;
    }
}
$text = "Нова заявка з сайту OnLan\n\n" . implode("\n", $lines);

// Optional attachment (contacts form): up to 5 MB, safe extensions only.
$file = null;
if (!empty($_FILES['attachment']['tmp_name']) && is_uploaded_file($_FILES['attachment']['tmp_name'])) {
    $f = $_FILES['attachment'];
    $ext = strtolower(pathinfo((string)$f['name'], PATHINFO_EXTENSION));
    $allowed = ['pdf', 'doc', 'docx', 'xls', 'xlsx', 'csv', 'png', 'jpg', 'jpeg', 'txt'];
    if ($f['error'] === UPLOAD_ERR_OK && $f['size'] <= 5 * 1024 * 1024 && in_array($ext, $allowed, true)) {
        $file = ['path' => $f['tmp_name'], 'name' => preg_replace('/[^\w.\- ]+/u', '_', (string)$f['name'])];
    } else {
        respond(422, ['ok' => false, 'error' => 'bad_file']);
    }
}

$sent = false;

if ($tgToken !== '' && $tgChat !== '') {
    $api = "https://api.telegram.org/bot{$tgToken}/";
    $ch = curl_init($api . 'sendMessage');
    curl_setopt_array($ch, [CURLOPT_POST => true, CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 10,
        CURLOPT_POSTFIELDS => ['chat_id' => $tgChat, 'text' => $text]]);
    $res = curl_exec($ch);
    $sent = $sent || ($res !== false && curl_getinfo($ch, CURLINFO_HTTP_CODE) === 200);
    curl_close($ch);
    if ($file) {
        $ch = curl_init($api . 'sendDocument');
        curl_setopt_array($ch, [CURLOPT_POST => true, CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 20,
            CURLOPT_POSTFIELDS => ['chat_id' => $tgChat, 'document' => new CURLFile($file['path'], '', $file['name'])]]);
        curl_exec($ch);
        curl_close($ch);
    }
}

if ($mailTo !== '') {
    $subject = '=?UTF-8?B?' . base64_encode('Заявка з сайту OnLan') . '?=';
    $headers = ['From: OnLan <' . $mailFrom . '>', 'MIME-Version: 1.0'];
    if ($emailOk) {
        $headers[] = 'Reply-To: ' . $email;
    }
    if ($file) {
        $b = md5(uniqid('', true));
        $headers[] = "Content-Type: multipart/mixed; boundary=\"$b\"";
        $body = "--$b\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n"
            . chunk_split(base64_encode($text))
            . "--$b\r\nContent-Type: application/octet-stream; name=\"{$file['name']}\"\r\nContent-Transfer-Encoding: base64\r\n"
            . "Content-Disposition: attachment; filename=\"{$file['name']}\"\r\n\r\n"
            . chunk_split(base64_encode((string)file_get_contents($file['path']))) . "--$b--";
    } else {
        $headers[] = 'Content-Type: text/plain; charset=UTF-8';
        $body = $text;
    }
    $sent = @mail($mailTo, $subject, $body, implode("\r\n", $headers)) || $sent;
}

respond($sent ? 200 : 502, ['ok' => $sent]);
