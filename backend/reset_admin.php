<?php
// backend/reset_admin.php
require_once 'config/db.php';
header('Content-Type: application/json');

$password = 'admin123';
$new_hash = password_hash($password, PASSWORD_DEFAULT);

try {
    $stmt = $conn->prepare("UPDATE users SET password_hash = :hash WHERE email = 'admin@chatyou.com'");
    $stmt->bindParam(':hash', $new_hash);
    $stmt->execute();
    
    if ($stmt->rowCount() > 0) {
        echo json_encode([
            'status' => 'success', 
            'message' => 'Password reset successfully to: admin123',
            'new_hash' => $new_hash
        ]);
    } else {
        echo json_encode([
            'status' => 'warning', 
            'message' => 'No rows updated. User might not exist or password was same.'
        ]);
        
        // Try creating if not exists
        $stmt_check = $conn->prepare("SELECT id FROM users WHERE email = 'admin@chatyou.com'");
        $stmt_check->execute();
        if ($stmt_check->rowCount() == 0) {
             $stmt_ins = $conn->prepare("INSERT INTO users (username, email, password_hash, role, is_verified) VALUES ('admin', 'admin@chatyou.com', :hash, 'admin', 1)");
             $stmt_ins->bindParam(':hash', $new_hash);
             $stmt_ins->execute();
             echo json_encode(['status' => 'success', 'message' => 'Admin user created with password: admin123']);
        }
    }
} catch (PDOException $e) {
    echo json_encode(['status' => 'error', 'message' => $e->getMessage()]);
}
?>
