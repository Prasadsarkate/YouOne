<?php
// backend/debug_user.php
require_once 'config/db.php';
header('Content-Type: application/json');

$email = 'admin@chatyou.com';
$password = 'admin123';

try {
    $stmt = $conn->prepare("SELECT id, email, password_hash, role FROM users WHERE email = :email");
    $stmt->bindParam(':email', $email);
    $stmt->execute();
    
    $user = $stmt->fetch(PDO::FETCH_ASSOC);
    
    if (!$user) {
        echo json_encode(['status' => 'error', 'message' => 'User not found']);
    } else {
        $check = password_verify($password, $user['password_hash']);
        echo json_encode([
            'status' => 'success',
            'user' => $user,
            'password_check' => $check,
            'hash_algo' => password_get_info($user['password_hash'])
        ]);
    }
} catch (PDOException $e) {
    echo json_encode(['status' => 'error', 'message' => $e->getMessage()]);
}
?>
