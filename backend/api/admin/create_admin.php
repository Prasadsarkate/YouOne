<?php
// backend/api/admin/create_admin.php
require_once '../../config/cors.php';
require_once '../../config/db.php';
require_once '../../config/admin_middleware.php';

authenticateAdmin($conn); // Ensure only existing admins can create new admins

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

$data = json_decode(file_get_contents("php://input"));

if (!isset($data->email) || !isset($data->password) || !isset($data->username)) {
    http_response_code(400);
    echo json_encode(['error' => 'Missing required fields']);
    exit;
}

$email = htmlspecialchars(strip_tags($data->email));
$username = htmlspecialchars(strip_tags($data->username));
$password = password_hash($data->password, PASSWORD_DEFAULT);

try {
    // Check if email exists
    $checkQuery = "SELECT id FROM users WHERE email = :email";
    $stmt = $conn->prepare($checkQuery);
    $stmt->bindParam(':email', $email);
    $stmt->execute();
    
    if ($stmt->rowCount() > 0) {
        http_response_code(409);
        echo json_encode(['error' => 'Email already exists']);
        exit;
    }

    $query = "INSERT INTO users (username, email, password_hash, role, is_verified) VALUES (:username, :email, :password, 'admin', 1)";
    $stmt = $conn->prepare($query);
    
    $stmt->bindParam(':username', $username);
    $stmt->bindParam(':email', $email);
    $stmt->bindParam(':password', $password);
    
    if ($stmt->execute()) {
        http_response_code(201);
        echo json_encode(['message' => 'Admin created successfully']);
    } else {
        http_response_code(500);
        echo json_encode(['error' => 'Failed to create admin']);
    }
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Database error: ' . $e->getMessage()]);
}
?>
