<?php
session_set_cookie_params(0); // Ensure session cookie dies when browser closes
session_start();
define('PRO_ESTRICH', true);

$method = $_SERVER['REQUEST_METHOD'];

// --- DYNAMIC PATH HANDLING ---
// Automatically detect the subfolder path (e.g., /Programmēšana/KursaDarbs/public)
// This ensures CSS and JS load correctly on local IPs and mobile devices.
$basePath = rtrim(str_replace('\\', '/', dirname($_SERVER['SCRIPT_NAME'])), '/');
$uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
if ($basePath && strpos($uri, $basePath) === 0) {
    $uri = substr($uri, strlen($basePath));
}
if ($uri !== '/') $uri = rtrim($uri, '/'); // Normalize URI by removing trailing slashes
if (empty($uri)) $uri = '/';

// Define BASE_URL early so it's available for API redirects and asset loading
define('BASE_URL', $basePath . '/');

// --- SESSION SECURITY ---
// API calls are ignored so background tasks don't log you out.
$isAdminPath = (strpos($uri, '/admin') === 0);
$isApiPath = (strpos($uri, '/api') === 0);

if (isset($_SESSION['admin_logged_in']) && !$isAdminPath && !$isApiPath) {
    unset($_SESSION['admin_logged_in']);
}

// --- SIMPLE API ROUTING ---
if (strpos($uri, '/api') === 0) {
    if ($uri === '/api/reviews') {
        if ($method === 'POST') {
            require __DIR__ . '/../php/submit_review.php';
        } else {
            require __DIR__ . '/../php/get_reviews.php';
        }
    } elseif ($uri === '/api/settings') {
        require __DIR__ . '/../php/get_settings.php';
    } elseif ($uri === '/api/track-event') {
        require __DIR__ . '/../php/track_event.php';
    } elseif ($uri === '/api/contact') {
        require __DIR__ . '/../php/contact_submit.php';
    } else {
        header("HTTP/1.1 404 Not Found");
        echo json_encode(['error' => 'API route not found']);
    }
    exit;
}

// --- ADMIN ROUTING ---
if ($uri === '/admin/login') {
    require_once __DIR__ . '/../admin/login.php';
    exit;
}

if ($uri === '/admin/panel') {
    require_once __DIR__ . '/../admin/panel.php';
    exit;
}

// --- PAGE RENDERING (Legacy/Template) ---
require_once __DIR__ . '/router.php';
$page_to_include = get_page_to_include();
?>
<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Estrich Kosten Rechner Deutschland | Schnell & Präzise Kalkulation</title>
  <meta name="description" content="Berechne Estrich Boden Preise schnell und genau. Ideal für Bauunternehmen in Deutschland. Sofortige Kostenschätzung für Fläche und Stärke.">
  <link rel="stylesheet" href="<?= BASE_URL ?>assets/css/style.css">
  <link rel="stylesheet" href="<?= BASE_URL ?>assets/css/mobile.css">
  <link rel="icon" type="image/png" href="/assets/images/favicon.png">
</head>
<body class="lang-loading" id="sakums">
  <script>const BASE_URL = '<?= BASE_URL ?>';</script>
  <!-- Load scripts in head with defer to ensure they are ready before DOMContentLoaded -->
  <script src="<?= BASE_URL ?>assets/js/script.js" defer></script> <!-- loadReviews is in script.js, so load before translations.js -->
  <script src="<?= BASE_URL ?>assets/js/calculator.js" defer></script>
  <script src="<?= BASE_URL ?>assets/js/translations.js" defer></script>

<div class="main-header-container">
  <header class="Virsraksti header-row">

    <div class="header-spacer"></div>

    <div class="header-center">
      <img src="<?= BASE_URL ?>assets/images/logo.webp" alt="PRO ESTRICH SIA Logo" class="logo">
      <h1>PRO ESTRICH</h1>
      <p data-key="slogan">Jūsu grīdas mūsu kaislība</p>
    </div>

    <div class="lang-wrapper">
      <button id="lang-btn"></button>
      <span id="lang-text">DE</span>
    </div>

  </header>

  <nav>
    <a href="index.php?page=home#sakums"><span data-key="nav1">Sākums</span></a>
    <a href="index.php?page=pakalpojumi"><span data-key="nav2">Pakalpojumi</span></a>
    <a href="index.php?page=reviewForm"><span data-key="nav4">Atsauksmes</span></a>
    <a href="index.php?page=home#kontakti"><span data-key="nav3">Kontakti</span></a>
  </nav>
</div>

<main class="main-content">
<?php
// Include the determined page content.
if (file_exists($page_to_include)) {
    include $page_to_include;
} else {
    // Fallback if the file doesn't exist, though the router should prevent this.
    echo "<p style='text-align:center; color:red;'>Error: Page content not found.</p>";
}
?>
</main>

<footer>
  <p>© 2026 PRO ESTRICH</p>
  <a href="index.php?page=impressum">Impressum</a>
  <a href="index.php?page=privacy">Privacy Policy</a>
</footer>

<!-- visi javascripti vajadzīgie -->
<div id="cookie-consent-banner" class="cookie-banner">
  <p data-key="cookieConsentText">This website uses essential cookies for basic functionality.</p>
  <button id="accept-cookies-btn" data-key="cookieConsentBtn">OK</button>
  <button id="decline-cookies-btn" data-key="cookieConsentDecline"></button>
</div>

</body>
</html>