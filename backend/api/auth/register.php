<?php
// backend/api/auth/register.php
require_once '../../config/cors.php';
require_once '../../config/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

$data = json_decode(file_get_contents("php://input"));

if (!isset($data->username) || !isset($data->email) || !isset($data->password)) {
    http_response_code(400);
    echo json_encode(['error' => 'Missing required fields']);
    exit;
}

$username = htmlspecialchars(strip_tags($data->username));
$email = htmlspecialchars(strip_tags($data->email));
$password = password_hash($data->password, PASSWORD_DEFAULT);
$role = isset($data->role) ? $data->role : 'user';

try {
    // Check if email or username exists
    $check_query = "SELECT id FROM users WHERE email = :email OR username = :username";
    $check_stmt = $conn->prepare($check_query);
    $check_stmt->bindParam(':email', $email);
    $check_stmt->bindParam(':username', $username);
    $check_stmt->execute();

    if ($check_stmt->rowCount() > 0) {
        http_response_code(409);
        echo json_encode(['error' => 'User already exists']);
        exit;
    }

    // Insert new user
    $query = "INSERT INTO users (username, email, password_hash, role) VALUES (:username, :email, :password, :role)";
    $stmt = $conn->prepare($query);
    $stmt->bindParam(':username', $username);
    $stmt->bindParam(':email', $email);
    $stmt->bindParam(':password', $password);
    $stmt->bindParam(':role', $role);

    if ($stmt->execute()) {
        $user_id = $conn->lastInsertId();
        
        // Generate Token
        $token = bin2hex(random_bytes(32));
        $update_token = "UPDATE users SET api_token = :token WHERE id = :id";
        $token_stmt = $conn->prepare($update_token);
        $token_stmt->bindParam(':token', $token);
        $token_stmt->bindParam(':id', $user_id);
        $token_stmt->execute();

        echo json_encode([
            'message' => 'User registered successfully',
            'token' => $token,
            'user' => [
                'id' => $user_id,
                'username' => $username,
                'email' => $email,
                'role' => $role
            ]
        ]);
    } else {
        http_response_code(500);
        echo json_encode(['error' => 'Registration failed']);
    }
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Database error: ' . $e->getMessage()]);
}
?>
