<?php
// backend/api/user/profile.php
require_once '../../config/cors.php';
require_once '../../config/db.php';
require_once '../../config/admin_middleware.php'; // Reuse middleware for auth check

// Verify Token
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
$stmt = $conn->prepare("SELECT id, username, email, role, avatar_url, interests, gender, language FROM users WHERE api_token = :token");
$stmt->bindParam(':token', $token);
$stmt->execute();
$user = $stmt->fetch(PDO::FETCH_ASSOC);

if (!$user) {
    http_response_code(401);
    echo json_encode(['error' => 'Invalid token']);
    exit;
}

// Handle GET (Fetch Profile)
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    // Decode JSON fields
    $user['interests'] = json_decode($user['interests'] ?? '[]');
    
    // Construct full avatar URL if exists
    if ($user['avatar_url'] && !filter_var($user['avatar_url'], FILTER_VALIDATE_URL)) {
        $protocol = isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] === 'on' ? "https" : "http";
        $host = $_SERVER['HTTP_HOST'];
        $base_path = '/youone/uploads/avatars/'; // Adjust based on your setup
        $user['avatar_url'] = "$protocol://$host$base_path" . $user['avatar_url'];
    }

    echo json_encode($user);
    exit;
}

// Handle POST/PUT (Update Profile)
if ($_SERVER['REQUEST_METHOD'] === 'POST' || $_SERVER['REQUEST_METHOD'] === 'PUT') {
    $data = json_decode(file_get_contents("php://input"));

    if (!$data) {
        http_response_code(400);
        echo json_encode(['error' => 'Invalid JSON']);
        exit;
    }

    // Prepare updates
    $updates = [];
    $params = [':id' => $user['id']];

    if (isset($data->nickname)) {
        $updates[] = "full_name = :full_name"; // Using full_name as nickname/display name
        $params[':full_name'] = htmlspecialchars(strip_tags($data->nickname));
    }
    
    // Note: Username cannot be changed easily generally, but full_name can be used as nickname

    if (isset($data->interests)) {
        $updates[] = "interests = :interests";
        $params[':interests'] = json_encode($data->interests);
    }

    if (isset($data->gender)) {
        $updates[] = "gender = :gender";
        $params[':gender'] = $data->gender;
    }

    if (isset($data->language)) {
        $updates[] = "language = :language";
        $params[':language'] = $data->language;
    }

    if (empty($updates)) {
        echo json_encode(['message' => 'No changes provided']);
        exit;
    }

    $sql = "UPDATE users SET " . implode(', ', $updates) . " WHERE id = :id";
    
    try {
        $updateStmt = $conn->prepare($sql);
        $updateStmt->execute($params);
        
        // Fetch updated user
        $stmt->execute(); // Re-run select
        $updatedUser = $stmt->fetch(PDO::FETCH_ASSOC);
        $updatedUser['interests'] = json_decode($updatedUser['interests'] ?? '[]');

        echo json_encode(['message' => 'Profile updated successfully', 'user' => $updatedUser]);
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(['error' => 'Update failed: ' . $e->getMessage()]);
    }
}
?>
