<?php
// includes/sidebar.php
// Reusable Admin Console Sidebar menu
?>
<aside class="admin-sidebar">
    <div style="text-align: center; margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border);">
        <i class="fa-solid fa-circle-user" style="font-size: 3.5rem; color: var(--primary); margin-bottom: 0.5rem; display: block;"></i>
        <h4 style="font-size: 1.1rem; font-weight: 700;"><?php echo htmlspecialchars($_SESSION['admin_name'] ?? 'Admin Officer'); ?></h4>
        <span style="font-size: 0.75rem; color: #64748b; font-weight: 600; text-transform: uppercase;">System Administrator</span>
    </div>
    
    <h5 class="sidebar-title">Management</h5>
    <ul class="sidebar-menu">
        <li><a href="index.php" class="sidebar-link <?php echo ($currentPage === 'index.php') ? 'active' : ''; ?>"><i class="fa-solid fa-chart-pie"></i> Dashboard Stats</a></li>
        <li><a href="events.php" class="sidebar-link <?php echo ($currentPage === 'events.php' || $currentPage === 'add_event.php' || $currentPage === 'edit_event.php') ? 'active' : ''; ?>"><i class="fa-solid fa-calendar-days"></i> Manage Events</a></li>
        <li><a href="add_event.php" class="sidebar-link <?php echo ($currentPage === 'add_event.php') ? 'active' : ''; ?>"><i class="fa-solid fa-plus"></i> Create New Event</a></li>
        <li><a href="participants.php" class="sidebar-link <?php echo ($currentPage === 'participants.php') ? 'active' : ''; ?>"><i class="fa-solid fa-users"></i> View Registrations</a></li>
    </ul>
    
    <div style="margin-top: 3rem; padding-top: 1rem; border-top: 1px solid var(--border);">
        <a href="logout.php" class="sidebar-link" style="color: var(--error);"><i class="fa-solid fa-right-from-bracket"></i> Logout Session</a>
    </div>
</aside>
