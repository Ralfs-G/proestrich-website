<?php
// Returns settings as JSON
header('Content-Type: application/json; charset=utf-8');
// Disable error printing to avoid breaking JSON
ini_set('display_errors', 0);

include __DIR__ . "/db.php";

// Fetch settings
$sql = "SELECT * FROM settings WHERE id = 1";
$result = $conn->query($sql);
$settings = $result->fetch_assoc();

// Prepare response with defaults if columns are missing
$response = [
    'cement' => isset($settings['price_cement']) ? (float)$settings['price_cement'] : 2.5,
    'anhydrite' => isset($settings['price_anhydrite']) ? (float)$settings['price_anhydrite'] : 3.0
];

echo json_encode($response);