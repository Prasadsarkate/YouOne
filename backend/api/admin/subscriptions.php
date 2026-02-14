<?php
// backend/api/admin/subscriptions.php
require_once '../../config/cors.php';
require_once '../../config/db.php';
require_once '../../config/admin_middleware.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

authenticateAdmin($conn);

try {
    $query = "
        SELECT 
            s.*, 
            sub.username as subscriber_name, 
            cre.username as creator_name 
        FROM subscriptions s
        JOIN users sub ON s.subscriber_id = sub.id
        JOIN users cre ON s.creator_id = cre.id
        ORDER BY s.start_date DESC
    ";
    $stmt = $conn->prepare($query);
    $stmt->execute();
    $subscriptions = $stmt->fetchAll();

    echo json_encode($subscriptions);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Database error']);
}
?>
