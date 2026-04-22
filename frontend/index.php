<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Maharashtra Forts Explorer</title>
    <link rel="stylesheet" href="css/style.css">
</head>
<body>

<header>
    <div class="nav-container">
        <a href="#" class="logo" id="navLogo">Maharshtra Forts</a>
        <nav>
            <ul>
                <li><a id="navHome">Home</a></li>
                <li id="navUserArea">
                    <a id="navLoginBtn" class="btn btn-outline" style="padding: 0.5rem 1.5rem; color:#fff; border-color:var(--accent);">Login to Quiz</a>
                </li>
            </ul>
        </nav>
    </div>
</header>

<main>
    <!-- View 1: HOME (List of Forts) -->
    <div id="homeView" class="view-section active">
        <section class="hero">
            <h1>Explore Top 50 Magnificent Forts</h1>
            <p>Uncover the glory of Maharashtra's historic strongholds. Play quizzes and test your knowledge!</p>
        </section>

        <div class="search-container">
            <input type="text" id="searchInput" class="search-input" placeholder="Search incredible forts...">
        </div>

        <section class="fort-grid" id="fortGrid">
            <!-- Dynamically injected by JS -->
        </section>
    </div>

    <!-- View 2: Authentication -->
    <div id="loginView" class="view-section">
        <div class="auth-box">
            <h2>Welcome Explorer!</h2>
            <p style="margin-bottom:2rem; color:#666;">Login to access fort quizzes and track your journey.</p>
            <input type="text" id="usernameInput" class="form-input" placeholder="Enter your username (e.g. ShivajiDurg)">
            <input type="password" id="passwordInput" class="form-input" placeholder="Password (anything works)">
            <button id="loginSubmitBtn" class="btn" style="width: 100%; padding: 1rem; font-size:1.2rem;">Start Exploring</button>
        </div>
    </div>

    <!-- View 3: Fort Details & Quiz -->
    <div id="detailsView" class="view-section">
        <button id="backBtn" class="btn btn-outline" style="margin-bottom: 2rem;">&larr; Back to Map</button>
        <div id="fortContent">
            <!-- Dynamically injected -->
        </div>
    </div>
</main>

<footer>
    <div style="text-align:center; padding: 2rem; background: var(--primary-dark); color: white;">
        <p>&copy; 2026 Maharashtra Forts Explorer - 50 Forts Collection</p>
    </div>
</footer>

<script src="js/data.js"></script>
<script src="js/app.js"></script>
</body>
</html>
