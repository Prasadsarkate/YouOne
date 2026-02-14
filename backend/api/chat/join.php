<?php
// backend/api/chat/join.php
require_once '../../config/cors.php';
require_once '../../config/db.php';

// Auth is optional for guest users, but if token provided, we link to user
$user_id = null;
$headers = apache_request_headers();
$auth_header = isset($headers['Authorization']) ? $headers['Authorization'] : (isset($_SERVER['HTTP_AUTHORIZATION']) ? $_SERVER['HTTP_AUTHORIZATION'] : null);

if ($auth_header) {
    $token = str_replace('Bearer ', '', $auth_header);
    $stmt = $conn->prepare("SELECT id FROM users WHERE api_token = :token");
    $stmt->bindParam(':token', $token);
    $stmt->execute();
    $user = $stmt->fetch(PDO::FETCH_ASSOC);
    if ($user) {
        $user_id = $user['id'];
    }
}

$data = json_decode(file_get_contents("php://input"));

if (!isset($data->peer_id)) {
    http_response_code(400);
    echo json_encode(['error' => 'Missing peer_id']);
    exit;
}

$peer_id = htmlspecialchars(strip_tags($data->peer_id));
$interests = isset($data->interests) ? json_encode($data->interests) : null;
$language = isset($data->language) ? htmlspecialchars(strip_tags($data->language)) : 'en';

try {
    // Clean up old entries for this peer_id
    $delStmt = $conn->prepare("DELETE FROM waiting_room WHERE peer_id = :peer_id");
    $delStmt->bindParam(':peer_id', $peer_id);
    $delStmt->execute();

    // Insert new entry
    $sql = "INSERT INTO waiting_room (peer_id, user_id, interests, language, is_connected) VALUES (:peer_id, :user_id, :interests, :language, 0)";
    $stmt = $conn->prepare($sql);
    $stmt->bindParam(':peer_id', $peer_id);
    $stmt->bindParam(':user_id', $user_id);
    $stmt->bindParam(':interests', $interests);
    $stmt->bindParam(':language', $language);
    
    $stmt->execute();

    echo json_encode(['status' => 'success', 'message' => 'Joined waiting room']);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Database error: ' . $e->getMessage()]);
}
?>
