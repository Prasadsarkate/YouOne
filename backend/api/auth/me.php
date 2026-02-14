<?php
// backend/api/auth/me.php
require_once '../../config/cors.php';
require_once '../../config/db.php';
require_once '../../config/auth_middleware.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

$user = authenticate($conn);

echo json_encode([
    'user' => $user
]);
?>
