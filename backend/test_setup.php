<?php
// backend/test_setup.php
header('Content-Type: application/json');
require_once 'config/cors.php';
require_once 'config/db.php';

$response = [
    'status' => 'ok',
    'message' => 'PHP is working',
    'db_connection' => false,
    'admin_user_exists' => false,
    'users_count' => 0
];

try {
    if ($conn) {
        $response['db_connection'] = true;
        
        $stmt = $conn->query("SELECT COUNT(*) FROM users");
        $response['users_count'] = $stmt->fetchColumn();

        $stmt = $conn->prepare("SELECT id, email, password_hash FROM users WHERE email = 'admin@chatyou.com'");
        $stmt->execute();
        $user = $stmt->fetch(PDO::FETCH_ASSOC);

        if ($user) {
            $response['admin_user_exists'] = true;
            // Test password verification
            $response['password_check'] = password_verify('admin123', $user['password_hash']);
        }
    }
} catch (Exception $e) {
    $response['error'] = $e->getMessage();
}

echo json_encode($response);
?>
