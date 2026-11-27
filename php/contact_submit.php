<?php
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

// Keep the existing PHPMailer installation and SMTP settings.
require __DIR__ . '/PHPMailer/src/Exception.php';
require __DIR__ . '/PHPMailer/src/PHPMailer.php';
require __DIR__ . '/PHPMailer/src/SMTP.php';

function contactRedirect(string $status): void
{
    // BASE_URL is defined by the existing site router.
    header('Location: ' . BASE_URL . 'index.php?page=home&contact_status=' . rawurlencode($status) . '#kontakti');
    exit;
}

function contactRateLimit(string $bucket, int $limit, int $windowSeconds): bool
{
    // Use a server-side temporary file so the limit survives new PHP sessions.
    $ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
    $key = hash('sha256', $bucket . '|' . $ip);
    $file = rtrim(sys_get_temp_dir(), DIRECTORY_SEPARATOR) . DIRECTORY_SEPARATOR . 'proestrich_rl_' . $key . '.json';
    $handle = @fopen($file, 'c+');
    if ($handle === false) {
        // Do not break the live form if this hosting environment disallows temp files.
        return true;
    }
    @chmod($file, 0600);
    if (!flock($handle, LOCK_EX)) {
        fclose($handle);
        return true;
    }

    $now = time();
    $raw = stream_get_contents($handle);
    $times = json_decode($raw ?: '[]', true);
    if (!is_array($times)) {
        $times = [];
    }
    $times = array_values(array_filter($times, static function ($timestamp) use ($now, $windowSeconds) {
        return is_int($timestamp) && $timestamp > ($now - $windowSeconds);
    }));

    if (count($times) >= $limit) {
        flock($handle, LOCK_UN);
        fclose($handle);
        return false;
    }

    $times[] = $now;
    rewind($handle);
    ftruncate($handle, 0);
    fwrite($handle, json_encode($times));
    fflush($handle);
    flock($handle, LOCK_UN);
    fclose($handle);
    return true;
}

function containsContactLink(string $value): bool
{
    // Reject explicit URLs, www links, and bare domains such as example.com.
    return (bool) preg_match('~(?:https?\s*://|ftp\s*://|www\s*\.|(?:^|[\s<>()])(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,}(?::\d{2,5})?(?:[/\?#][^\s]*)?)~iu', $value);
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    contactRedirect('error');
}

// Rate-limit every POST attempt, including invalid submissions.
if (!contactRateLimit('contact', 3, 900)) {
    contactRedirect('error');
}

$nameRaw = $_POST['name'] ?? '';
$emailRaw = $_POST['email'] ?? '';
$messageRaw = $_POST['message'] ?? '';
if (!is_string($nameRaw) || !is_string($emailRaw) || !is_string($messageRaw)) {
    contactRedirect('error');
}

$name = trim(strip_tags($nameRaw));
$email = trim($emailRaw);
$message = trim(strip_tags($messageRaw));
$name = preg_replace('/[\x00-\x1F\x7F]/u', '', $name) ?? '';
$message = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $message) ?? '';

if (
    $name === '' || mb_strlen($name, 'UTF-8') > 80 ||
    $email === '' || strlen($email) > 254 || !filter_var($email, FILTER_VALIDATE_EMAIL) ||
    $message === '' || mb_strlen($message, 'UTF-8') > 250 ||
    containsContactLink($name) || containsContactLink($message)
) {
    contactRedirect('error');
}

$mail = new PHPMailer(true);
try {
    // Existing SMTP configuration — intentionally preserved.
    $mail->isSMTP();
    $mail->Host       = 'smtp.gmail.com';
    $mail->SMTPAuth   = true;
    $mail->Username   = 'xaiger999@gmail.com';
    $mail->Password   = 'rbnz hoqg rfia xmxw';
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Port       = 587;

    $mail->setFrom('xaiger999@gmail.com', 'PRO ESTRICH Website');
    $mail->addAddress('vilnisgruzins1@gmail.com');
    $mail->addReplyTo($email, $name);
    $mail->isHTML(false);
    $mail->Subject = 'Jauna ziņa no: ' . $name;
    $mail->Body = "Vārds: {$name}\nE-pasts: {$email}\n\nZiņa:\n{$message}";
    $mail->send();

    // Tracking must not make a successfully sent email look like a failed submission.
    try {
        require __DIR__ . '/db.php';
        if (isset($conn) && $conn instanceof mysqli) {
            $stmt = $conn->prepare("UPDATE stats SET count = count + 1 WHERE event_name = 'contact_form_success'");
            if ($stmt) {
                $stmt->execute();
                $stmt->close();
            }
            $conn->close();
        }
    } catch (Throwable $ignored) {
        // The contact email has already been sent; keep the user-facing success state.
    }

    header('Location: ' . BASE_URL . 'index.php?page=home&contact_status=success#kontakti');
    exit;
} catch (Exception $e) {
    contactRedirect('error');
} catch (Throwable $e) {
    contactRedirect('error');
}
