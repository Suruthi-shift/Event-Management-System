<?php
// includes/navbar.php
// Navigation Bar included across all front-facing pages
?>
<nav class="navbar">
    <div class="navbar-container">
        <a href="<?php echo $homePath; ?>" class="navbar-logo">
            <i class="fa-solid fa-calendar-check logo-icon"></i>
            <span>Smart<span class="text-blue">Events</span></span>
        </a>
        
        <button class="navbar-toggle" id="navbarToggle" aria-label="Toggle navigation">
            <i class="fa-solid fa-bars"></i>
        </button>
        
        <ul class="navbar-menu" id="navbarMenu">
            <li><a href="<?php echo $homePath; ?>" class="nav-link <?php echo ($currentPage === 'index.php' && $isInUser) ? 'active' : ''; ?>">Home</a></li>
            <li><a href="<?php echo $eventsPath; ?>" class="nav-link <?php echo ($currentPage === 'events.php') ? 'active' : ''; ?>">Events</a></li>
            <li><a href="<?php echo $aboutPath; ?>" class="nav-link <?php echo ($currentPage === 'about.php') ? 'active' : ''; ?>">About</a></li>
            <li><a href="<?php echo $contactPath; ?>" class="nav-link <?php echo ($currentPage === 'contact.php') ? 'active' : ''; ?>">Contact</a></li>
            
            <?php if (isset($_SESSION['admin_logged_in']) && $_SESSION['admin_logged_in'] === true): ?>
                <li><a href="<?php echo $dashboardPath; ?>" class="nav-link btn-dashboard"><i class="fa-solid fa-gauge"></i> Admin Console</a></li>
                <li><a href="<?php echo $logoutPath; ?>" class="nav-link btn-logout"><i class="fa-solid fa-right-from-bracket"></i> Logout</a></li>
            <?php else: ?>
                <li><a href="<?php echo $loginPath; ?>" class="nav-link btn-login <?php echo ($currentPage === 'login.php') ? 'active' : ''; ?>"><i class="fa-solid fa-user-tie"></i> Admin Login</a></li>
            <?php endif; ?>
        </ul>
    </div>
</nav>
