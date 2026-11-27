<?php
function reviewRedirect(string $status, string $message = ''): void
{
    $url = BASE_URL . 'index.php?page=reviewForm&review_status=' . rawurlencode($status);
    if ($message !== '') {
        $url .= '&msg=' . rawurlencode($message);
    }
    header('Location: ' . $url);
    exit;
}

function reviewRateLimit(string $bucket, int $limit, int $windowSeconds): bool
{
    // File-based per-IP limit; unlike a PHP session, this persists across sessions.
    $ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
    $key = hash('sha256', $bucket . '|' . $ip);
    $file = rtrim(sys_get_temp_dir(), DIRECTORY_SEPARATOR) . DIRECTORY_SEPARATOR . 'proestrich_rl_' . $key . '.json';
    $handle = @fopen($file, 'c+');
    if ($handle === false) {
        return true; // Avoid breaking the live site if temp-file access is restricted.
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

function containsReviewLink(string $value): bool
{
    return (bool) preg_match('~(?:https?\s*://|ftp\s*://|www\s*\.|(?:^|[\s<>()])(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,}(?::\d{2,5})?(?:[/\?#][^\s]*)?)~iu', $value);
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    reviewRedirect('error', 'invalid_request');
}

if (!reviewRateLimit('reviews', 2, 3600)) {
    reviewRedirect('error', 'rate_limited');
}

$nameRaw = $_POST['name'] ?? null;
$textRaw = $_POST['text'] ?? null;
$langRaw = $_POST['language'] ?? null;
$ratingRaw = $_POST['rating'] ?? null;
if (!is_string($nameRaw) || !is_string($textRaw) || !is_string($langRaw) || !is_scalar($ratingRaw)) {
    reviewRedirect('error', 'missing_fields');
}

$name = trim(strip_tags($nameRaw));
$text = trim(strip_tags($textRaw));
$lang = trim($langRaw);
$name = preg_replace('/[\x00-\x1F\x7F]/u', '', $name) ?? '';
$text = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $text) ?? '';
$ratingString = (string) $ratingRaw;

// Keep language values aligned with the site's existing Latvian, Russian and English forms.
$allowedLanguages = ['lv', 'ru', 'en', 'de'];
if (
    $name === '' || mb_strlen($name, 'UTF-8') > 80 ||
    $text === '' || mb_strlen($text, 'UTF-8') > 150 ||
    !in_array($lang, $allowedLanguages, true) ||
    !preg_match('/^[1-5]$/', $ratingString) ||
    containsReviewLink($name) || containsReviewLink($text)
) {
    reviewRedirect('error', 'invalid_fields');
}
$rating = (int) $ratingString;

require __DIR__ . '/db.php';

try {
    // New reviews are explicitly unapproved until an administrator approves them.
    $stmt = $conn->prepare('INSERT INTO reviews (name, text, lang, rating, approved) VALUES (?, ?, ?, ?, 0)');
    if (!$stmt) {
        $conn->close();
        reviewRedirect('error', 'dberror');
    }
    $stmt->bind_param('sssi', $name, $text, $lang, $rating);
    $ok = $stmt->execute();
    $stmt->close();
    $conn->close();

    if ($ok) {
        reviewRedirect('success');
    }
    reviewRedirect('error', 'dberror');
} catch (Throwable $e) {
    if (isset($conn) && $conn instanceof mysqli) {
        $conn->close();
    }
    reviewRedirect('error', 'dberror');
}
