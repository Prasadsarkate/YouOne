<?php
// backend/api/creator/apply.php
require_once '../../config/cors.php';
require_once '../../config/db.php';
require_once '../../config/auth_middleware.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

$user = authenticate($conn);

// Check if user already applied
try {
    $check = $conn->prepare("SELECT id, status FROM creator_applications WHERE user_id = :uid");
    $check->bindParam(':uid', $user['id']);
    $check->execute();
    if ($check->rowCount() > 0) {
        $existing = $check->fetch();
        if ($existing['status'] === 'pending') {
            http_response_code(409);
            echo json_encode(['error' => 'You already have a pending application']);
            exit;
        }
        if ($existing['status'] === 'approved') {
            http_response_code(409);
            echo json_encode(['error' => 'You are already a creator']);
            exit;
        }
    }
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Database error']);
    exit;
}

// Handle File Upload
if (!isset($_FILES['video'])) {
    http_response_code(400);
    echo json_encode(['error' => 'No video file uploaded']);
    exit;
}

$file = $_FILES['video'];
$allowed_types = ['video/mp4', 'video/webm', 'video/ogg'];
$max_size = 50 * 1024 * 1024; // 50MB

if (!in_array($file['type'], $allowed_types)) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid file type. Only MP4, WebM, Ogg allowed.']);
    exit;
}

if ($file['size'] > $max_size) {
    http_response_code(400);
    echo json_encode(['error' => 'File too large. Max 50MB.']);
    exit;
}

$upload_dir = '../../uploads/';
// Create uploads directory if not exists
if (!is_dir($upload_dir)) {
    mkdir($upload_dir, 0755, true);
}

$extension = pathinfo($file['name'], PATHINFO_EXTENSION);
$filename = 'verification_' . $user['id'] . '_' . time() . '.' . $extension;
$filepath = $upload_dir . $filename;
// Public URL path (relative to API root or domain)
// Assuming API is at http://localhost/youone/api/creator/apply.php
// Video will be at http://localhost/youone/uploads/filename
$public_url = '/youone/uploads/' . $filename;

if (move_uploaded_file($file['tmp_name'], $filepath)) {
    // Save to Database
    $bio = isset($_POST['bio']) ? htmlspecialchars(strip_tags($_POST['bio'])) : '';
    $social_links = isset($_POST['social_links']) ? $_POST['social_links'] : '{}';

    try {
        $query = "INSERT INTO creator_applications (user_id, bio, social_links, video_path, status) VALUES (:uid, :bio, :socials, :video, 'pending')";
        $stmt = $conn->prepare($query);
        $stmt->bindParam(':uid', $user['id']);
        $stmt->bindParam(':bio', $bio);
        $stmt->bindParam(':socials', $social_links);
        $stmt->bindParam(':video', $public_url);
        
        if ($stmt->execute()) {
            echo json_encode(['message' => 'Application submitted successfully']);
        } else {
            // Delete file if DB insert fails
            unlink($filepath);
            http_response_code(500);
            echo json_encode(['error' => 'Failed to save application']);
        }
    } catch (PDOException $e) {
        // Delete file if DB error
        unlink($filepath);
        http_response_code(500);
        echo json_encode(['error' => 'Database error: ' . $e->getMessage()]);
    }
} else {
    http_response_code(500);
    echo json_encode(['error' => 'Failed to upload file']);
}
?>
