<?php
require_once 'config.php';

if (!isset($_SESSION['admin_logged_in']) || $_SESSION['admin_logged_in'] !== true) {
    header('Location: login.php');
    exit;
}

$name = $location = $history = $image = '';
$edit_id = 0;
$is_editing = false;
$error = '';

// Check if editing
if (isset($_GET['edit'])) {
    $edit_id = $_GET['edit'];
    $is_editing = true;
    
    $stmt = $pdo->prepare("SELECT * FROM forts WHERE id = :id");
    $stmt->execute(['id' => $edit_id]);
    $fort = $stmt->fetch();
    
    if($fort) {
        $name = $fort['name'];
        $location = $fort['location'];
        $history = $fort['history'];
        $image = $fort['image'];
    } else {
        header("Location: admin_dashboard.php");
        exit;
    }
}

// Handle Form Submit
if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $name = trim($_POST['name']);
    $location = trim($_POST['location']);
    $history = trim($_POST['history']);
    
    $is_editing = isset($_POST['id']) && !empty($_POST['id']);
    $id = $is_editing ? $_POST['id'] : null;

    // Image upload handling
    $image_path = $is_editing ? $_POST['current_image'] : '';

    if (isset($_FILES['image']) && $_FILES['image']['error'] == 0) {
        $allowed = ['jpg', 'jpeg', 'png', 'gif', 'webp'];
        $filename = $_FILES['image']['name'];
        $ext = strtolower(pathinfo($filename, PATHINFO_EXTENSION));
        
        if (in_array($ext, $allowed)) {
            $new_filename = uniqid() . '.' . $ext;
            $upload_path = 'uploads/' . $new_filename;
            
            if (move_uploaded_file($_FILES['image']['tmp_name'], $upload_path)) {
                $image_path = $upload_path;
            } else {
                $error = "Failed to upload image.";
            }
        } else {
            $error = "Invalid file type. Only JPG, PNG, GIF, WEBP are allowed.";
        }
    } else {
        // If no file uploaded but URL provided
        if(isset($_POST['image_url']) && !empty(trim($_POST['image_url'])) && isset($_FILES['image']) && $_FILES['image']['error'] != 0) {
             $image_path = trim($_POST['image_url']);
        } elseif (!$is_editing && empty($_FILES['image']['tmp_name'])) {
            $error = "Please upload an image or provide an image URL.";
        }
    }

    if (empty($error)) {
        if ($is_editing) {
            $sql = "UPDATE forts SET name = :name, location = :location, history = :history, image = :image WHERE id = :id";
            $stmt = $pdo->prepare($sql);
            $stmt->execute([
                'name' => $name,
                'location' => $location,
                'history' => $history,
                'image' => $image_path,
                'id' => $id
            ]);
            header("Location: admin_dashboard.php?status=updated");
            exit;
        } else {
            $sql = "INSERT INTO forts (name, location, history, image) VALUES (:name, :location, :history, :image)";
            $stmt = $pdo->prepare($sql);
            $stmt->execute([
                'name' => $name,
                'location' => $location,
                'history' => $history,
                'image' => $image_path
            ]);
            header("Location: admin_dashboard.php?status=added");
            exit;
        }
    }
}

?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php echo $is_editing ? 'Edit Fort' : 'Add Fort'; ?> - Admin Dashboard</title>
    <link rel="stylesheet" href="../frontend/css/style.css">
</head>
<body>

<header>
    <div class="nav-container">
        <a href="../frontend/index.php" class="logo">Maharshtra Forts</a>
        <nav>
            <ul>
                <li><a href="admin_dashboard.php">Dashboard</a></li>
                <li><a href="logout.php">Logout</a></li>
            </ul>
        </nav>
    </div>
</header>

<main>
    <div class="form-container">
        <h2><?php echo $is_editing ? 'Edit Fort: ' . htmlspecialchars($name) : 'Add New Fort'; ?></h2>
        
        <?php if(!empty($error)): ?>
            <div class="alert alert-danger"><?php echo $error; ?></div>
        <?php endif; ?>

        <form action="<?php echo htmlspecialchars($_SERVER["PHP_SELF"]); ?>" method="post" enctype="multipart/form-data">
            
            <?php if($is_editing): ?>
                <input type="hidden" name="id" value="<?php echo $edit_id; ?>">
                <input type="hidden" name="current_image" value="<?php echo htmlspecialchars($image); ?>">
            <?php endif; ?>

            <div class="form-group">
                <label>Fort Name</label>
                <input type="text" name="name" class="form-control" value="<?php echo htmlspecialchars($name); ?>" required>
            </div>
            
            <div class="form-group">
                <label>Location</label>
                <input type="text" name="location" class="form-control" value="<?php echo htmlspecialchars($location); ?>" required>
            </div>
            
            <div class="form-group">
                <label>History / Details</label>
                <textarea name="history" class="form-control" required rows="6"><?php echo htmlspecialchars($history); ?></textarea>
            </div>
            
            <div class="form-group">
                <label>Upload Image (or leave empty to keep current/use URL)</label>
                <input type="file" name="image" id="imageInput" class="form-control" accept="image/*">
                
                <p style="margin: 0.5rem 0; font-weight: bold; text-align: center;">OR</p>

                <label>Image URL</label>
                <input type="url" name="image_url" class="form-control" placeholder="https://..." value="<?php echo ($is_editing && strpos($image, 'http') === 0) ? htmlspecialchars($image) : ''; ?>">

                <?php if($is_editing && !empty($image)): ?>
                    <p style="margin-top:0.5rem; font-size:0.9rem;">Current Image:</p>
                    <img src="<?php echo htmlspecialchars($image); ?>" alt="Preview" style="max-width: 100px; display:block;">
                <?php endif; ?>

                <img id="imagePreview" alt="Image Preview">
            </div>

            <div class="form-group">
                <input type="submit" class="btn" value="<?php echo $is_editing ? 'Update Fort' : 'Save Fort'; ?>">
                <a href="admin_dashboard.php" class="btn" style="background-color: #6c757d; margin-left: 10px;">Cancel</a>
            </div>
        </form>
    </div>
</main>

<footer>
    <p>&copy; 2026 Maharashtra Forts Explorer. All rights reserved.</p>
</footer>

<script src="../frontend/js/script.js"></script>
</body>
</html>
