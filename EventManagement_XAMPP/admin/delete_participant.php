<?php
// admin/delete_participant.php
// Participant Deletion Processor - Smart Event Management System

require_once '../config/database.php';
require_once '../includes/header.php';

// Protect page
checkAdminAuth();

$id = isset($_GET['id']) && is_numeric($_GET['id']) ? (int)$_GET['id'] : 0;

if ($id > 0) {
    try {
        $pdo = getDatabaseConnection();

        $del_stmt = $pdo->prepare("DELETE FROM participants WHERE id = :id");
        $del_stmt->execute(['id' => $id]);

        // Redirect back with success message
        header("Location: participants.php?success=deleted");
        exit;

    } catch (PDOException $e) {
        die("Participant deletion failed: " . $e->getMessage());
    }
} else {
    header("Location: participants.php");
    exit;
}
?>
