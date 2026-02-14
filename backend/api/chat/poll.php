<?php
// backend/api/chat/poll.php
require_once '../../config/cors.php';
require_once '../../config/db.php';

$data = json_decode(file_get_contents("php://input"));

if (!isset($data->peer_id)) {
    http_response_code(400);
    echo json_encode(['error' => 'Missing peer_id']);
    exit;
}

$my_peer_id = htmlspecialchars(strip_tags($data->peer_id));
$language = isset($data->language) ? htmlspecialchars(strip_tags($data->language)) : 'en';

try {
    // 1. Update heartbeat for self
    $hbStmt = $conn->prepare("UPDATE waiting_room SET last_heartbeat = CURRENT_TIMESTAMP WHERE peer_id = :peer_id");
    $hbStmt->bindParam(':peer_id', $my_peer_id);
    $hbStmt->execute();

    // 2. Clean up stale users (> 30 seconds inactivity)
    $conn->exec("DELETE FROM waiting_room WHERE last_heartbeat < (NOW() - INTERVAL 30 SECOND)");

    // 3. Find a partner
    // Conditions: Not me, Not connected, Same language (optional but good for matching)
    // Prioritize longest waiting users
    $sql = "SELECT peer_id, interests FROM waiting_room 
            WHERE peer_id != :my_peer_id 
            AND is_connected = 0 
            AND language = :language
            ORDER BY created_at ASC 
            LIMIT 1";
            
    $stmt = $conn->prepare($sql);
    $stmt->bindParam(':my_peer_id', $my_peer_id);
    $stmt->bindParam(':language', $language);
    $stmt->execute();

    $partner = $stmt->fetch(PDO::FETCH_ASSOC);

    if ($partner) {
        // Found a partner!
        // In a real transactional system, we should lock these rows.
        // For simplicity, we just return the partner info.
        
        $partner['interests'] = json_decode($partner['interests'] ?? '[]');
        echo json_encode(['status' => 'matched', 'partner' => $partner]);
    } else {
        echo json_encode(['status' => 'waiting']);
    }

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Database error: ' . $e->getMessage()]);
}
?>
