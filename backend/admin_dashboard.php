<?php
require_once 'config.php';

if (!isset($_SESSION['admin_logged_in']) || $_SESSION['admin_logged_in'] !== true) {
    header('Location: login.php');
    exit;
}

$stmt = $pdo->query("SELECT id, name, location, created_at FROM forts ORDER BY created_at DESC");
$forts = $stmt->fetchAll(PDO::FETCH_ASSOC);
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin Dashboard</title>
    <link rel="stylesheet" href="../frontend/css/style.css">
</head>
<body>

<header>
    <div class="nav-container">
        <a href="../frontend/index.php" class="logo">Maharshtra Forts</a>
        <nav>
            <ul>
                <li><a href="../frontend/index.php" target="_blank">View Site</a></li>
                <li><a href="logout.php">Logout</a></li>
            </ul>
        </nav>
    </div>
</header>

<main>
    <div class="admin-header">
        <h2>Dashboard - Manage Forts</h2>
        <a href="add_fort.php" class="btn">+ Add New Fort</a>
    </div>

    <?php if(isset($_GET['status'])): ?>
        <?php if($_GET['status'] == 'added'): ?>
            <div class="alert alert-success">Fort successfully added!</div>
        <?php elseif($_GET['status'] == 'deleted'): ?>
            <div class="alert alert-success">Fort deleted successfully.</div>
        <?php elseif($_GET['status'] == 'updated'): ?>
            <div class="alert alert-success">Fort updated successfully.</div>
        <?php endif; ?>
    <?php endif; ?>

    <table class="admin-table">
        <thead>
            <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Location</th>
                <th>Added On</th>
                <th>Actions</th>
            </tr>
        </thead>
        <tbody>
            <?php if(count($forts) > 0): ?>
                <?php foreach($forts as $f): ?>
                <tr>
                    <td><?php echo $f['id']; ?></td>
                    <td><?php echo htmlspecialchars($f['name']); ?></td>
                    <td><?php echo htmlspecialchars($f['location']); ?></td>
                    <td><?php echo date('M d, Y', strtotime($f['created_at'])); ?></td>
                    <td>
                        <a href="add_fort.php?edit=<?php echo $f['id']; ?>" class="btn" style="padding: 0.3rem 0.8rem; font-size: 0.9rem; margin-right: 0.5rem;">Edit</a>
                        <a href="delete_fort.php?id=<?php echo $f['id']; ?>" class="btn btn-danger" style="padding: 0.3rem 0.8rem; font-size: 0.9rem;" onclick="return confirm('Are you sure you want to delete this fort?');">Delete</a>
                    </td>
                </tr>
                <?php endforeach; ?>
            <?php else: ?>
                <tr>
                    <td colspan="5" style="text-align: center;">No forts found.</td>
                </tr>
            <?php endif; ?>
        </tbody>
    </table>
</main>

<footer>
    <p>&copy; 2026 Maharashtra Forts Explorer. All rights reserved.</p>
</footer>

</body>
</html>
