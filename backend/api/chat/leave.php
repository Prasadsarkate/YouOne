<?php
// backend/api/chat/leave.php
require_once '../../config/cors.php';
require_once '../../config/db.php';

$data = json_decode(file_get_contents("php://input"));

if (!isset($data->peer_id)) {
    http_response_code(400);
    echo json_encode(['error' => 'Missing peer_id']);
    exit;
}

$peer_id = htmlspecialchars(strip_tags($data->peer_id));

try {
    $stmt = $conn->prepare("DELETE FROM waiting_room WHERE peer_id = :peer_id");
    $stmt->bindParam(':peer_id', $peer_id);
    $stmt->execute();

    echo json_encode(['status' => 'success', 'message' => 'Left waiting room']);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Database error: ' . $e->getMessage()]);
}
?>
