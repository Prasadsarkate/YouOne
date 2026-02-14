<?php
// backend/api/auth/login.php
require_once '../../config/cors.php';
require_once '../../config/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

$data = json_decode(file_get_contents("php://input"));

if (!isset($data->email) || !isset($data->password)) {
    http_response_code(400);
    echo json_encode(['error' => 'Missing email or password']);
    exit;
}

$email = htmlspecialchars(strip_tags($data->email));

try {
    $query = "SELECT id, username, email, password_hash, role, api_token FROM users WHERE email = :email";
    $stmt = $conn->prepare($query);
    $stmt->bindParam(':email', $email);
    $stmt->execute();

    if ($stmt->rowCount() > 0) {
        $user = $stmt->fetch();
        if (password_verify($data->password, $user['password_hash'])) {
            
            // Generate new token if not exists or rotate it
            $token = bin2hex(random_bytes(32));
            $update_token = "UPDATE users SET api_token = :token WHERE id = :id";
            $token_stmt = $conn->prepare($update_token);
            $token_stmt->bindParam(':token', $token);
            $token_stmt->bindParam(':id', $user['id']);
            $token_stmt->execute();

            echo json_encode([
                'message' => 'Login successful',
                'token' => $token,
                'user' => [
                    'id' => $user['id'],
                    'username' => $user['username'],
                    'email' => $user['email'],
                    'role' => $user['role']
                ]
            ]);
        } else {
            http_response_code(401);
            echo json_encode(['error' => 'Invalid credentials']);
        }
    } else {
        http_response_code(401);
        echo json_encode(['error' => 'Invalid credentials']);
    }
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Database error: ' . $e->getMessage()]);
}
?>
