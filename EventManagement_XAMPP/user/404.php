<?php
// user/404.php
// 404 Error Page - Smart Event Management System

require_once '../includes/header.php';
?>

<div style="max-width: 600px; margin: 5rem auto; text-align: center; padding: 2rem;">
    <div style="font-size: 6rem; font-weight: 800; color: var(--primary); line-height: 1; margin-bottom: 1.5rem; font-family: var(--font-display);">
        404
    </div>
    
    <div style="width: 80px; height: 80px; border-radius: 50%; background-color: var(--error-light); color: var(--error); display: inline-flex; align-items: center; justify-content: center; font-size: 2rem; margin-bottom: 2rem;">
        <i class="fa-solid fa-compass-slash"></i>
    </div>
    
    <h1 style="font-size: 2rem; font-weight: 800; margin-bottom: 0.75rem;">Page Not Found</h1>
    <p style="color: var(--gray-dark); font-size: 1.05rem; max-width: 500px; margin: 0 auto 2.5rem auto; line-height: 1.6;">
        Oops! The coordinates you entered are offline or the file has been moved. Let's redirect you back to a safe harbor.
    </p>
    
    <div style="display: flex; gap: 1rem; justify-content: center;">
        <a href="index.php" class="btn btn-primary"><i class="fa-solid fa-house"></i> Return Home</a>
        <a href="events.php" class="btn btn-secondary"><i class="fa-solid fa-calendar"></i> Browse Events</a>
    </div>
</div>

<?php require_once '../includes/footer.php'; ?>
