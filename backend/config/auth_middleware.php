<?php
// backend/config/auth_middleware.php

function authenticate($conn) {
    $headers = getallheaders();
    $auth_header = isset($headers['Authorization']) ? $headers['Authorization'] : '';

    if (!$auth_header) {
        http_response_code(401);
        echo json_encode(['error' => 'No token provided']);
        exit;
    }

    $token = str_replace('Bearer ', '', $auth_header);

    try {
        $query = "SELECT id, username, email, role, is_verified, is_banned FROM users WHERE api_token = :token";
        $stmt = $conn->prepare($query);
        $stmt->bindParam(':token', $token);
        $stmt->execute();

        if ($stmt->rowCount() > 0) {
            return $stmt->fetch();
        } else {
            http_response_code(401);
            echo json_encode(['error' => 'Invalid token']);
            exit;
        }
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(['error' => 'Authentication error']);
        exit;
    }
}
?>
