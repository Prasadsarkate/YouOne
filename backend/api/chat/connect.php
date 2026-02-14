<?php
// backend/api/chat/connect.php
require_once '../../config/cors.php';
require_once '../../config/db.php';

$data = json_decode(file_get_contents("php://input"));

if (!isset($data->peer_id) || !isset($data->action)) {
    http_response_code(400);
    echo json_encode(['error' => 'Missing required fields']);
    exit;
}

$peer_id = htmlspecialchars(strip_tags($data->peer_id));
$action = $data->action; // 'connect' or 'disconnect'

try {
    $is_connected = ($action === 'connect') ? 1 : 0;
    
    $stmt = $conn->prepare("UPDATE waiting_room SET is_connected = :status WHERE peer_id = :peer_id");
    $stmt->bindParam(':status', $is_connected, PDO::PARAM_INT);
    $stmt->bindParam(':peer_id', $peer_id);
    $stmt->execute();

    echo json_encode(['status' => 'success']);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Database error: ' . $e->getMessage()]);
}
?>
