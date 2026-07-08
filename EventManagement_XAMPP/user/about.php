<?php
// user/about.php
// About Page for Participants - Smart Event Management System

require_once '../includes/header.php';
?>

<section class="static-page-card" style="margin-top: 1.5rem;">
    <h1 class="static-page-title">About <span class="text-blue">Smart Events</span></h1>
    <p style="text-align: center; color: var(--gray-dark); max-width: 800px; margin: 0 auto 3rem auto; font-size: 1.1rem;">
        Smart Event Management System is a modern digital platform designed to completely automate and streamline campus and corporate event organizations.
    </p>

    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 3rem; align-items: center; margin-bottom: 4rem;">
        <div>
            <h2 style="font-size: 1.75rem; margin-bottom: 1.25rem;">Our Mission</h2>
            <p style="color: var(--gray-dark); margin-bottom: 1.25rem; font-size: 0.95rem; line-height: 1.7;">
                We aim to eliminate tedious, manual paper-based registration logs, spreadsheet tracking, and disconnected coordination. Our tool provides event organizers with robust admin controls, real-time statistics, and visual insights, while participants enjoy instant, barrier-free, mobile-friendly registrations.
            </p>
            <p style="color: var(--gray-dark); font-size: 0.95rem; line-height: 1.7;">
                Whether you are coordinating an inter-collegiate programming hackathon, cultural choreographic battles, athletic tournaments, or interactive educational camps, Smart Events delivers a unified workspace to execute with precision.
            </p>
        </div>
        <div>
            <img src="https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=1000" alt="Event Collaboration" style="width: 100%; border-radius: var(--radius); box-shadow: var(--shadow-md);" onerror="this.src='https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=1000'">
        </div>
    </div>

    <h2 style="text-align: center; margin-bottom: 1.5rem; font-size: 1.75rem;">Platform Pillars</h2>
    <div class="info-cards-grid">
        <div class="info-card">
            <h3><i class="fa-solid fa-bolt"></i> Instant Registration</h3>
            <p style="font-size: 0.9rem; color: var(--gray-dark);">Participants sign up under 60 seconds with live duplicate detection, instant registration cards, and auto-updated rosters.</p>
        </div>
        
        <div class="info-card">
            <h3><i class="fa-solid fa-chart-line"></i> Admin Dashboard</h3>
            <p style="font-size: 0.9rem; color: var(--gray-dark);">A complete statistics panel summarizing total events, upcoming schedules, completed records, and participant count dynamically.</p>
        </div>

        <div class="info-card">
            <h3><i class="fa-solid fa-shield-halved"></i> Data Integrity</h3>
            <p style="font-size: 0.9rem; color: var(--gray-dark);">Secured with robust PHP PDO prepared statements protecting against SQL Injections and XSS sanitizations natively.</p>
        </div>
    </div>
</section>

<?php require_once '../includes/footer.php'; ?>
