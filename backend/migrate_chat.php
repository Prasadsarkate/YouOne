<?php
// backend/migrate_chat.php
require_once 'config/db.php';

header('Content-Type: application/json');

try {
    $sql = file_get_contents('update_chat_schema.sql');
    $conn->exec($sql);
    echo json_encode(['status' => 'success', 'message' => 'Database schema updated successfully']);
} catch (PDOException $e) {
    echo json_encode(['status' => 'error', 'message' => $e->getMessage()]);
}
?>
