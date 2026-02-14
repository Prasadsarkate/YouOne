<?php
// backend/api/admin/creator_applications.php
require_once '../../config/cors.php';
require_once '../../config/db.php';
require_once '../../config/admin_middleware.php';

$admin = authenticateAdmin($conn);

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    // List pending applications
    try {
        $query = "
            SELECT ca.*, u.username as nickname, u.email, u.avatar_url 
            FROM creator_applications ca
            JOIN users u ON ca.user_id = u.id
            WHERE ca.status = 'pending'
            ORDER BY ca.created_at DESC
        ";
        $stmt = $conn->prepare($query);
        $stmt->execute();
        echo json_encode($stmt->fetchAll());
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(['error' => 'Database error']);
    }
} elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Approve or Reject
    $data = json_decode(file_get_contents("php://input"));
    
    if (!isset($data->application_id) || !isset($data->action)) {
        http_response_code(400);
        echo json_encode(['error' => 'Missing required fields']);
        exit;
    }

    $app_id = $data->application_id;
    $action = $data->action; // 'approve' or 'reject'
    $reason = isset($data->reason) ? $data->reason : null;

    if (!in_array($action, ['approve', 'reject'])) {
        http_response_code(400);
        echo json_encode(['error' => 'Invalid action']);
        exit;
    }

    try {
        $conn->beginTransaction();

        // Update Application Status
        $status_query = "UPDATE creator_applications SET status = :status, rejection_reason = :reason, updated_at = NOW() WHERE id = :id";
        $stmt = $conn->prepare($status_query);
        $status = ($action === 'approve') ? 'approved' : 'rejected';
        $stmt->bindParam(':status', $status);
        $stmt->bindParam(':reason', $reason);
        $stmt->bindParam(':id', $app_id);
        $stmt->execute();

        // If Approved, Update User Role
        if ($action === 'approve') {
            // Get user_id from application
            $get_uid = $conn->prepare("SELECT user_id FROM creator_applications WHERE id = :id");
            $get_uid->bindParam(':id', $app_id);
            $get_uid->execute();
            $app = $get_uid->fetch();

            if ($app) {
                $update_user = $conn->prepare("UPDATE users SET role = 'creator', is_verified = 1 WHERE id = :uid");
                $update_user->bindParam(':uid', $app['user_id']);
                $update_user->execute();
            }
        }

        $conn->commit();
        echo json_encode(['message' => 'Application ' . $status . ' successfully']);

    } catch (PDOException $e) {
        $conn->rollBack();
        http_response_code(500);
        echo json_encode(['error' => 'Database error: ' . $e->getMessage()]);
    }
} else {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
}
?>
