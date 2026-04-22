<?php
require_once 'config.php';

if (!isset($_SESSION['admin_logged_in']) || $_SESSION['admin_logged_in'] !== true) {
    header('Location: login.php');
    exit;
}

if (isset($_GET['id']) && !empty($_GET['id'])) {
    $id = $_GET['id'];
    
    // First fetch to get image path for deletion if it's a local file
    $stmt = $pdo->prepare("SELECT image FROM forts WHERE id = :id");
    $stmt->execute(['id' => $id]);
    $fort = $stmt->fetch();

    if ($fort && !empty($fort['image']) && strpos($fort['image'], 'http') !== 0) {
        if(file_exists($fort['image'])) {
            unlink($fort['image']); // Delete physical file
        }
    }

    $stmt = $pdo->prepare("DELETE FROM forts WHERE id = :id");
    if($stmt->execute(['id' => $id])) {
        header("Location: admin_dashboard.php?status=deleted");
    } else {
        header("Location: admin_dashboard.php?status=error");
    }
    exit;
} else {
    header("Location: admin_dashboard.php");
    exit;
}
?>
