<?php
require_once '../backend/config.php';

if (!isset($_GET['id']) || empty($_GET['id'])) {
    header("Location: index.php");
    exit;
}

$id = $_GET['id'];
$stmt = $pdo->prepare("SELECT * FROM forts WHERE id = :id");
$stmt->execute(['id' => $id]);
$fort = $stmt->fetch(PDO::FETCH_ASSOC);

if (!$fort) {
    echo "Fort not found!";
    exit;
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php echo htmlspecialchars($fort['name']); ?> - Forts Explorer</title>
    <link rel="stylesheet" href="css/style.css">
    <style>
        .fort-details {
            max-width: 800px;
            margin: 0 auto;
            background: #fff;
            padding: 2rem;
            border-radius: 12px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.08);
        }
        .details-img {
            width: 100%;
            max-height: 400px;
            object-fit: cover;
            border-radius: 8px;
            margin-bottom: 2rem;
        }
    </style>
</head>
<body>

<header>
    <div class="nav-container">
        <a href="index.php" class="logo">Maharshtra Forts</a>
        <nav>
            <ul>
                <li><a href="index.php">Home</a></li>
                <li><a href="../backend/login.php">Admin Login</a></li>
            </ul>
        </nav>
    </div>
</header>

<main>
    <div class="fort-details">
        <a href="index.php" class="btn" style="margin-bottom: 1rem;">&larr; Back to Home</a>
        <img src="<?php echo strpos($fort['image'], 'http') === 0 ? htmlspecialchars($fort['image']) : '../backend/' . htmlspecialchars($fort['image']); ?>" alt="<?php echo htmlspecialchars($fort['name']); ?>" class="details-img">
        <h1 class="fort-title"><?php echo htmlspecialchars($fort['name']); ?></h1>
        <p class="fort-location"><strong>Location:</strong> <?php echo htmlspecialchars($fort['location']); ?></p>
        <div style="margin-top: 1.5rem; line-height: 1.8;">
            <h3 style="color: #8b5a2b; margin-bottom: 0.5rem;">History</h3>
            <p><?php echo nl2br(htmlspecialchars($fort['history'])); ?></p>
        </div>
    </div>
</main>

<footer>
    <p>&copy; 2026 Maharashtra Forts Explorer. All rights reserved.</p>
</footer>

</body>
</html>
