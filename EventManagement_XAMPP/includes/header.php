<?php
// includes/header.php
// Global header template supporting responsive navbar and folder depth resolutions

if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

// Function to check admin authentication helper
function checkAdminAuth() {
    if (!isset($_SESSION['admin_logged_in']) || $_SESSION['admin_logged_in'] !== true) {
        $currentPage = basename($_SERVER['PHP_SELF']);
        $isInAdmin = strpos($_SERVER['PHP_SELF'], '/admin/') !== false;
        
        $redirectUrl = $isInAdmin ? "login.php" : "admin/login.php";
        // If we are at root level, login.php is directly there
        if (!$isInAdmin && strpos($_SERVER['PHP_SELF'], '/user/') === false) {
            $redirectUrl = "login.php";
        } elseif (strpos($_SERVER['PHP_SELF'], '/user/') !== false) {
            $redirectUrl = "../login.php";
        }
        
        header("Location: " . $redirectUrl . "?error=unauthorized");
        exit;
    }
}

// Detect subfolders to dynamically resolve assets and links
$currentPage = basename($_SERVER['PHP_SELF']);
$isInAdmin = strpos($_SERVER['PHP_SELF'], '/admin/') !== false;
$isInUser = strpos($_SERVER['PHP_SELF'], '/user/') !== false;

if ($isInAdmin) {
    $prefix = "../";
    $cssPath = "../assets/css/style.css";
    $jsPath = "../assets/js/script.js";
    $homePath = "../user/index.php";
    $aboutPath = "../user/about.php";
    $contactPath = "../user/contact.php";
    $eventsPath = "../user/events.php";
    $loginPath = "../login.php";
    $logoutPath = "../logout.php";
    $dashboardPath = "index.php";
} elseif ($isInUser) {
    $prefix = "../";
    $cssPath = "../assets/css/style.css";
    $jsPath = "../assets/js/script.js";
    $homePath = "index.php";
    $aboutPath = "about.php";
    $contactPath = "contact.php";
    $eventsPath = "events.php";
    $loginPath = "../login.php";
    $logoutPath = "../logout.php";
    $dashboardPath = "../admin/index.php";
} else {
    // Root level files
    $prefix = "";
    $cssPath = "assets/css/style.css";
    $jsPath = "assets/js/script.js";
    $homePath = "user/index.php";
    $aboutPath = "user/about.php";
    $contactPath = "user/contact.php";
    $eventsPath = "user/events.php";
    $loginPath = "login.php";
    $logoutPath = "logout.php";
    $dashboardPath = "admin/index.php";
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Smart Event Management System</title>
    <!-- Google Fonts: Inter & Outfit -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Outfit:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <!-- Font Awesome Icons -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <!-- Main Custom CSS Stylesheet -->
    <link rel="stylesheet" href="<?php echo $cssPath; ?>">
</head>
<body>

    <!-- NAVBAR include -->
    <?php include_once __DIR__ . '/navbar.php'; ?>

    <!-- Global container wrapper for layout structure -->
    <main class="main-content-wrapper">
