<?php
// admin/dashboard.php
// Admin Dashboard Control Panel - Smart Event Management System

require_once '../config/database.php';
require_once '../includes/header.php';

// Protect page
checkAdminAuth();

$pdo = getDatabaseConnection();

// Fetch counts for stats card
$total_events_count = $pdo->query("SELECT COUNT(*) FROM events")->fetchColumn();
$total_participants_count = $pdo->query("SELECT COUNT(*) FROM participants")->fetchColumn();

// Fetch upcoming & completed based on 2026-07-07 date marker
$today = '2026-07-07';
$upcoming_count = $pdo->query("SELECT COUNT(*) FROM events WHERE status = 'Active' AND event_date >= '$today'")->fetchColumn();
$completed_count = $pdo->query("SELECT COUNT(*) FROM events WHERE status = 'Completed' OR (status = 'Active' AND event_date < '$today')")->fetchColumn();

// Fetch latest 3 events added
$latest_events_stmt = $pdo->query("SELECT * FROM events ORDER BY id DESC LIMIT 3");
$latest_events = $latest_events_stmt->fetchAll();

// Fetch latest 5 registrations with joined Event Name
$latest_regs_sql = "SELECT p.*, e.name AS event_name 
                    FROM participants p 
                    JOIN events e ON p.registered_event = e.event_id 
                    ORDER BY p.id DESC LIMIT 5";
$latest_regs_stmt = $pdo->query($latest_regs_sql);
$latest_regs = $latest_regs_stmt->fetchAll();
?>

<div class="admin-container">
    
    <!-- ADMIN SIDEBAR NAVIGATION -->
    <?php include_once '../includes/sidebar.php'; ?>

    <!-- ADMIN DASHBOARD WORKSPACE -->
    <section class="admin-workspace">
        <div class="section-header" style="margin-bottom: 1.5rem;">
            <h2 class="section-title">Admin Dashboard Overview</h2>
            <span style="font-size: 0.9rem; color: #64748b; font-weight: 500;"><i class="fa-regular fa-clock"></i> Live Audit Time: <?php echo date('M d, Y'); ?></span>
        </div>

        <!-- STATS CARDS -->
        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-icon blue">
                    <i class="fa-solid fa-calendar-days"></i>
                </div>
                <div class="stat-info">
                    <h3><?php echo $total_events_count; ?></h3>
                    <p>Total Events</p>
                </div>
            </div>

            <div class="stat-card">
                <div class="stat-icon green">
                    <i class="fa-solid fa-hourglass-start"></i>
                </div>
                <div class="stat-info">
                    <h3><?php echo $upcoming_count; ?></h3>
                    <p>Upcoming Events</p>
                </div>
            </div>

            <div class="stat-card">
                <div class="stat-icon orange">
                    <i class="fa-solid fa-calendar-check"></i>
                </div>
                <div class="stat-info">
                    <h3><?php echo $completed_count; ?></h3>
                    <p>Completed Events</p>
                </div>
            </div>

            <div class="stat-card">
                <div class="stat-icon purple">
                    <i class="fa-solid fa-users"></i>
                </div>
                <div class="stat-info">
                    <h3><?php echo $total_participants_count; ?></h3>
                    <p>Total Participants</p>
                </div>
            </div>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-top: 2rem;">
            <!-- RECENT EVENTS WIDGET -->
            <div style="background-color: var(--white); border-radius: var(--radius); border: 1px solid var(--border); padding: 1.5rem; box-shadow: var(--shadow);">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.25rem;">
                    <h3 style="font-size: 1.25rem; font-weight: 700;"><i class="fa-solid fa-clock-rotate-left text-blue"></i> Recently Created</h3>
                    <a href="events.php" style="font-size: 0.8rem; font-weight: 600;">View All</a>
                </div>

                <div style="display: flex; flex-direction: column; gap: 1rem;">
                    <?php if (count($latest_events) === 0): ?>
                        <p style="font-size: 0.9rem; color: #64748b; text-align: center; padding: 1rem;">No events created yet.</p>
                    <?php else: ?>
                        <?php foreach ($latest_events as $ev): ?>
                            <div style="display: flex; gap: 1rem; align-items: center; padding-bottom: 0.75rem; border-bottom: 1px solid #f1f5f9; last-child: border-bottom: none;">
                                <div style="width: 48px; height: 48px; border-radius: 8px; overflow: hidden; background-color: var(--gray-light); flex-shrink: 0;">
                                    <?php $p_img = !empty($ev['poster_image']) ? $ev['poster_image'] : 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&q=80&w=200'; ?>
                                    <img src="<?php echo htmlspecialchars($p_img); ?>" style="width: 100%; height: 100%; object-fit: cover;" onerror="this.src='https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&q=80&w=200'">
                                </div>
                                <div style="flex: 1;">
                                    <h4 style="font-size: 0.95rem; font-weight: 700; margin-bottom: 0.15rem;"><?php echo htmlspecialchars($ev['name']); ?></h4>
                                    <span style="font-size: 0.75rem; color: #64748b;"><i class="fa-regular fa-calendar"></i> <?php echo date('M d, Y', strtotime($ev['event_date'])); ?> | <?php echo htmlspecialchars($ev['category']); ?></span>
                                </div>
                                <span class="event-status status-<?php echo strtolower($ev['status']); ?>" style="margin-left: 0;"><?php echo $ev['status']; ?></span>
                            </div>
                        <?php endforeach; ?>
                    <?php endif; ?>
                </div>
            </div>

            <!-- LATEST REGISTRANTS WIDGET -->
            <div style="background-color: var(--white); border-radius: var(--radius); border: 1px solid var(--border); padding: 1.5rem; box-shadow: var(--shadow);">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.25rem;">
                    <h3 style="font-size: 1.25rem; font-weight: 700;"><i class="fa-solid fa-user-plus text-blue"></i> Latest Registrations</h3>
                    <a href="participants.php" style="font-size: 0.8rem; font-weight: 600;">View All</a>
                </div>

                <div style="display: flex; flex-direction: column; gap: 1rem;">
                    <?php if (count($latest_regs) === 0): ?>
                        <p style="font-size: 0.9rem; color: #64748b; text-align: center; padding: 1rem;">No participants registered yet.</p>
                    <?php else: ?>
                        <?php foreach ($latest_regs as $reg): ?>
                            <div style="padding-bottom: 0.75rem; border-bottom: 1px solid #f1f5f9; display: flex; justify-content: space-between; align-items: center;">
                                <div>
                                    <h4 style="font-size: 0.95rem; font-weight: 700; margin-bottom: 0.15rem;"><?php echo htmlspecialchars($reg['name']); ?></h4>
                                    <p style="font-size: 0.75rem; color: #64748b;">Registered for: <strong><?php echo htmlspecialchars($reg['event_name']); ?></strong></p>
                                    <span style="font-size: 0.7rem; color: #94a3b8;"><i class="fa-regular fa-clock"></i> <?php echo date('M d, g:i A', strtotime($reg['registration_date'])); ?></span>
                                </div>
                                <span style="font-family: monospace; font-size: 0.8rem; font-weight: 700; background-color: var(--gray-light); padding: 0.2rem 0.5rem; border-radius: 4px; border: 1px solid var(--border);"><?php echo htmlspecialchars($reg['participant_id']); ?></span>
                            </div>
                        <?php endforeach; ?>
                    <?php endif; ?>
                </div>
            </div>
        </div>

    </section>

</div>

<?php require_once '../includes/footer.php'; ?>
