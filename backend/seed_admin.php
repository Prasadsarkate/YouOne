<?php
// backend/seed_admin.php
require_once 'config/db.php';

header('Content-Type: application/json');

try {
    // Check if admin exists
    $stmt = $conn->prepare("SELECT id FROM users WHERE email = 'admin@chatyou.com'");
    $stmt->execute();
    
    if ($stmt->rowCount() > 0) {
        echo json_encode(['status' => 'exists', 'message' => 'Admin user already exists']);
    } else {
        // Insert admin
        $password = password_hash('admin123', PASSWORD_DEFAULT);
        $sql = "INSERT INTO users (username, email, password_hash, role, is_verified) 
                VALUES ('admin', 'admin@chatyou.com', :password, 'admin', 1)";
        
        $insert = $conn->prepare($sql);
        $insert->bindParam(':password', $password);
        $insert->execute();
        
        echo json_encode(['status' => 'success', 'message' => 'Admin user created successfully']);
    }
} catch (PDOException $e) {
    echo json_encode(['status' => 'error', 'message' => $e->getMessage()]);
}
?>
