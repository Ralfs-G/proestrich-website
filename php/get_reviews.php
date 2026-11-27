<?php
// Ensure the browser knows this is JSON
header('Content-Type: application/json; charset=utf-8');
// Disable error printing to the screen (so it doesn't break JSON syntax)
ini_set('display_errors', 0);

include __DIR__ . "/db.php";

// Removed language filter so all approved reviews are shown regardless of current site language
$stmt = $conn->prepare("SELECT name, text, rating, lang FROM reviews WHERE approved = 1 ORDER BY created_at DESC");
$stmt->execute();
$result = $stmt->get_result();

$reviews = [];

while($row = $result->fetch_assoc()){
    $row['name'] = htmlspecialchars($row['name'], ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    $row['text'] = htmlspecialchars($row['text'], ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    $row['lang'] = htmlspecialchars($row['lang'], ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');

    $row['stars'] = str_repeat("⭐", (int)$row['rating']);
    $reviews[] = $row;
}

echo json_encode($reviews, JSON_UNESCAPED_UNICODE);
