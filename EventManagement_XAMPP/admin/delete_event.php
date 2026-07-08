<?php
// admin/delete_event.php
// Delete Event Processor - Smart Event Management System

require_once '../config/database.php';
require_once '../includes/header.php';

// Protect page
checkAdminAuth();

$id = isset($_GET['id']) && is_numeric($_GET['id']) ? (int)$_GET['id'] : 0;

if ($id > 0) {
    try {
        $pdo = getDatabaseConnection();

        // 1. Fetch event first to clean up local poster file
        $stmt = $pdo->prepare("SELECT poster_image FROM events WHERE id = :id LIMIT 1");
        $stmt->execute(['id' => $id]);
        $event = $stmt->fetch();

        if ($event) {
            // Delete local poster file if exists inside assets/uploads
            if (!empty($event['poster_image']) && strpos($event['poster_image'], 'assets/uploads/') !== false) {
                $filePath = '../' . $event['poster_image'];
                if (file_exists($filePath)) {
                    unlink($filePath);
                }
            }

            // 2. Perform row deletion. Cascade settings in foreign key automatically delete registered participants too!
            $delete_stmt = $pdo->prepare("DELETE FROM events WHERE id = :id");
            $delete_stmt->execute(['id' => $id]);
        }

        // Redirect back with success status
        header("Location: events.php?success=deleted");
        exit;

    } catch (PDOException $e) {
        die("System deletion failure: " . $e->getMessage());
    }
} else {
    header("Location: events.php");
    exit;
}
?>
