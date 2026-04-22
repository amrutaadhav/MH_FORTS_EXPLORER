<?php
require_once 'config.php';

if (isset($_SESSION['admin_logged_in']) && $_SESSION['admin_logged_in'] === true) {
    header('Location: admin_dashboard.php');
    exit;
}

$error = '';

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $username = trim($_POST['username']);
    $password = trim($_POST['password']);

    if (!empty($username) && !empty($password)) {
        $stmt = $pdo->prepare("SELECT id, username, password FROM admin WHERE username = :username");
        $stmt->execute(['username' => $username]);
        
        if ($stmt->rowCount() == 1) {
            $row = $stmt->fetch();
            if (password_verify($password, $row['password'])) {
                $_SESSION['admin_logged_in'] = true;
                $_SESSION['admin_id'] = $row['id'];
                $_SESSION['admin_username'] = $row['username'];
                header("Location: admin_dashboard.php");
                exit;
            } else {
                $error = "Invalid username or password.";
            }
        } else {
            $error = "Invalid username or password.";
        }
    } else {
        $error = "Please enter both username and password.";
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin Login</title>
    <link rel="stylesheet" href="../frontend/css/style.css">
</head>
<body>

<header>
    <div class="nav-container">
        <a href="../frontend/index.php" class="logo">Maharshtra Forts</a>
        <nav>
            <ul>
                <li><a href="../frontend/index.php">Home</a></li>
            </ul>
        </nav>
    </div>
</header>

<main style="display:flex; align-items:center; justify-content:center;">
    <div class="form-container" style="width: 100%; max-width: 400px;">
        <h2 style="text-align: center; margin-bottom: 2rem; color: #5c4033;">Admin Login</h2>
        <?php if(!empty($error)): ?>
            <div class="alert alert-danger"><?php echo $error; ?></div>
        <?php endif; ?>
        <form action="<?php echo htmlspecialchars($_SERVER["PHP_SELF"]); ?>" method="post">
            <div class="form-group">
                <label>Username</label>
                <input type="text" name="username" class="form-control" required>
            </div>    
            <div class="form-group">
                <label>Password</label>
                <input type="password" name="password" class="form-control" required>
            </div>
            <div class="form-group">
                <p style="font-size: 0.8rem; color: #666;">Default credentials: admin / admin123</p>
            </div>
            <div class="form-group">
                <input type="submit" class="btn" value="Login" style="width: 100%;">
            </div>
        </form>
    </div>
</main>

<footer>
    <p>&copy; 2026 Maharashtra Forts Explorer. All rights reserved.</p>
</footer>

</body>
</html>
