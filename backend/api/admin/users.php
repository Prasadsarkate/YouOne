<?php
// backend/api/admin/users.php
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
    $query = "SELECT id, username as nickname, email, role, is_verified, is_banned, created_at FROM users ORDER BY created_at DESC";
    $stmt = $conn->prepare($query);
    $stmt->execute();
    $users = $stmt->fetchAll();

    echo json_encode($users);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Database error']);
}
?>
