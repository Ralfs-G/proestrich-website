<?php
// Ensure this file is not accessed directly.
if (!defined('PRO_ESTRICH')) {
    die('Direct access not allowed');
}

/**
 * Determines which page to load based on the 'page' URL parameter.
 *
 * @return string The path to the page file to be included.
 */
function get_page_to_include(): string
{
    // A whitelist of allowed page names. This is crucial for security.
    $allowed_pages = [
        'home',
        'pakalpojumi',
        'reviewForm',
        'privacy',
        'impressum',
        'dashboard', // Example admin page
        'login'     // Example admin page
    ];

    // Get the requested page from the URL, defaulting to 'home'.
    $requested_page = $_GET['page'] ?? 'home';

    if (!in_array($requested_page, $allowed_pages)) {
        $requested_page = 'home';
    }

    // Define paths relative to this file (public/router.php)
    // We go up one level to reach the root, then into pages/ or admin/
    $pages_dir = __DIR__ . '/../pages/';
    $admin_dir = __DIR__ . '/../admin/';

    // Check pages first, then admin
    if (file_exists($pages_dir . $requested_page . '.php')) {
        return $pages_dir . $requested_page . '.php';
    } elseif (file_exists($admin_dir . $requested_page . '.php')) {
        return $admin_dir . $requested_page . '.php';
    }

    return $pages_dir . 'home.php';
}