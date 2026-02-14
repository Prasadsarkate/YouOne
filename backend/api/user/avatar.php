<?php
// backend/api/user/avatar.php
require_once '../../config/cors.php';
require_once '../../config/db.php';

// Auth Check
$full_token = null;
$headers = apache_request_headers();
if (isset($headers['Authorization'])) {
    $full_token = $headers['Authorization'];
} elseif (isset($_SERVER['HTTP_AUTHORIZATION'])) {
    $full_token = $_SERVER['HTTP_AUTHORIZATION'];
}

if (!$full_token) {
    http_response_code(401);
    echo json_encode(['error' => 'No token provided']);
    exit;
}

$token = str_replace('Bearer ', '', $full_token);
$stmt = $conn->prepare("SELECT id FROM users WHERE api_token = :token");
$stmt->bindParam(':token', $token);
$stmt->execute();
$user = $stmt->fetch(PDO::FETCH_ASSOC);

if (!$user) {
    http_response_code(401);
    echo json_encode(['error' => 'Invalid token']);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

if (!isset($_FILES['avatar'])) {
    http_response_code(400);
    echo json_encode(['error' => 'No file uploaded']);
    exit;
}

$file = $_FILES['avatar'];
$allowed_types = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
$max_size = 5 * 1024 * 1024; // 5MB

if (!in_array($file['type'], $allowed_types)) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid file type. Only JPG, PNG, WEBP allowed']);
    exit;
}

if ($file['size'] > $max_size) {
    http_response_code(400);
    echo json_encode(['error' => 'File too large. Max 5MB']);
    exit;
}

// Upload Directory
$upload_dir = '../../uploads/avatars/';
if (!is_dir($upload_dir)) {
    mkdir($upload_dir, 0777, true);
}

// Generate unique filename
$ext = pathinfo($file['name'], PATHINFO_EXTENSION);
$filename = 'avatar_' . $user['id'] . '_' . time() . '.' . $ext;
$target_path = $upload_dir . $filename;

if (move_uploaded_file($file['tmp_name'], $target_path)) {
    // Update DB
    try {
        $updateStmt = $conn->prepare("UPDATE users SET avatar_url = :avatar WHERE id = :id");
        $updateStmt->bindParam(':avatar', $filename);
        $updateStmt->bindParam(':id', $user['id']);
        $updateStmt->execute();

        $protocol = isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] === 'on' ? "https" : "http";
        $host = $_SERVER['HTTP_HOST'];
        $full_url = "$protocol://$host/youone/uploads/avatars/$filename";

        echo json_encode([
            'message' => 'Avatar uploaded successfully',
            'avatar_url' => $full_url
        ]);
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(['error' => 'Database update failed']);
    }
} else {
    http_response_code(500);
    echo json_encode(['error' => 'Failed to save file']);
}
?>
