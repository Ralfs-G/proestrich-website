<?php
$data = json_decode(file_get_contents("php://input"), true);

include __DIR__ . "/db.php";

if (isset($data['action']) && $data['action'] === 'reset') {
    // Sets all statistics counts back to zero
    $conn->query("UPDATE stats SET count = 0");
    echo "reset ok";
} elseif (isset($data['event'])) {
    $event = $data['event'];
    $sql = "UPDATE stats SET count = count + 1 WHERE event_name = ?";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("s", $event);
    $stmt->execute();
    echo "ok";
}
?>