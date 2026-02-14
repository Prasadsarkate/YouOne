<?php
// backend/config/admin_middleware.php
require_once 'auth_middleware.php';

function authenticateAdmin($conn) {
    $user = authenticate($conn);
    
    if ($user['role'] !== 'admin') {
        http_response_code(403);
        echo json_encode(['error' => 'Access denied. Admins only.']);
        exit;
    }
    
    return $user;
}
?>
