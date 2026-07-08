<?php
// user/index.php
// Student Homepage - Smart Event Management System

require_once '../config/database.php';
require_once '../includes/header.php';

$pdo = getDatabaseConnection();

// Fetch 3 upcoming active events as featured events
$today = '2026-07-07';
$sql = "SELECT * FROM events WHERE status = 'Active' AND event_date >= :today ORDER BY event_date ASC LIMIT 3";
$stmt = $pdo->prepare($sql);
$stmt->execute(['today' => $today]);
$featured_events = $stmt->fetchAll();
?>

<!-- HERO WELCOME SECTION -->
<section class="hero-section">
    <h1 class="hero-title">Discover & Register for <br><span class="text-blue">Exciting Campus Events</span></h1>
    <p class="hero-subtitle">Simplify your registrations, explore technical hackathons, cultural nights, athletic meets, and skill workshops all in one centralized hub.</p>
    <div style="display: flex; gap: 1rem; justify-content: center; margin-top: 1.5rem;">
        <a href="events.php" class="btn btn-primary"><i class="fa-solid fa-compass"></i> Explore All Events</a>
        <a href="about.php" class="btn btn-secondary"><i class="fa-solid fa-circle-info"></i> Learn More</a>
    </div>
</section>

<!-- FEATURED EVENTS GRID -->
<section class="events-section" style="padding-top: 2rem;">
    <div class="section-header">
        <h2 class="section-title">Featured Upcoming Events</h2>
        <a href="events.php" class="btn btn-secondary" style="font-size: 0.85rem;"><i class="fa-solid fa-arrow-right-long"></i> View All</a>
    </div>

    <?php if (count($featured_events) === 0): ?>
        <div class="alert alert-danger" style="text-align: center; justify-content: center; padding: 2.5rem;">
            <div>
                <i class="fa-solid fa-calendar-xmark" style="font-size: 2rem; margin-bottom: 1rem; display: block; color: var(--error);"></i>
                No upcoming active events scheduled. Check back later!
            </div>
        </div>
    <?php else: ?>
        <div class="events-grid">
            <?php foreach ($featured_events as $event): ?>
                <div class="event-card">
                    <div class="event-poster-container">
                        <?php 
                        $poster = !empty($event['poster_image']) ? (strpos($event['poster_image'], 'assets/uploads/') === 0 ? $prefix . $event['poster_image'] : $event['poster_image']) : 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&q=80&w=1000';
                        ?>
                        <img src="<?php echo htmlspecialchars($poster); ?>" alt="<?php echo htmlspecialchars($event['name']); ?>" class="event-poster" onerror="this.src='https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&q=80&w=1000'">
                        <span class="category-tag"><?php echo htmlspecialchars($event['category']); ?></span>
                    </div>
                    
                    <div class="event-body">
                        <h3 class="event-card-title"><?php echo htmlspecialchars($event['name']); ?></h3>
                        <p class="event-card-desc"><?php echo htmlspecialchars($event['description']); ?></p>
                        
                        <div class="event-details-meta">
                            <div class="meta-item">
                                <i class="fa-solid fa-calendar-days"></i>
                                <span><strong>Date:</strong> <?php echo date('M d, Y', strtotime($event['event_date'])); ?></span>
                            </div>
                            <div class="meta-item">
                                <i class="fa-solid fa-clock"></i>
                                <span><strong>Time:</strong> <?php echo date('h:i A', strtotime($event['start_time'])); ?> - <?php echo date('h:i A', strtotime($event['end_time'])); ?></span>
                            </div>
                            <div class="meta-item">
                                <i class="fa-solid fa-location-dot"></i>
                                <span><strong>Venue:</strong> <?php echo htmlspecialchars($event['venue']); ?></span>
                            </div>
                        </div>

                        <div class="event-card-actions" style="margin-top: 1.25rem;">
                            <a href="register.php?event_id=<?php echo $event['event_id']; ?>" class="btn btn-primary" style="width: 100%; justify-content: center;">
                                <i class="fa-solid fa-user-plus"></i> Register Now
                            </a>
                        </div>
                    </div>
                </div>
            <?php endforeach; ?>
        </div>
    <?php endif; ?>
</section>

<!-- DYNAMIC STATS WIDGET -->
<section style="margin: 4rem 0; background: linear-gradient(135deg, #1e3a8a, #3b82f6); color: var(--white); border-radius: var(--radius); padding: 3rem 2rem; box-shadow: var(--shadow-md); text-align: center;">
    <h2 style="font-family: var(--font-display); font-size: 2rem; font-weight: 800; margin-bottom: 0.5rem; color: #fff;">Connecting the Campus Community</h2>
    <p style="opacity: 0.9; font-size: 1rem; max-width: 600px; margin: 0 auto 2.5rem auto;">SmartEvents acts as the digital backbone of campus activities, ensuring organized registries, secure user data, and hassle-free participations.</p>
    
    <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 2rem; max-width: 800px; margin: 0 auto;">
        <div>
            <h3 style="font-size: 2.5rem; font-weight: 800; color: #fff;"><?php echo $pdo->query("SELECT COUNT(*) FROM events")->fetchColumn(); ?></h3>
            <p style="opacity: 0.8; font-size: 0.85rem; font-weight: 600; text-transform: uppercase; margin-top: 0.25rem;">Total Events Hosted</p>
        </div>
        <div>
            <h3 style="font-size: 2.5rem; font-weight: 800; color: #fff;"><?php echo $pdo->query("SELECT COUNT(*) FROM participants")->fetchColumn(); ?></h3>
            <p style="opacity: 0.8; font-size: 0.85rem; font-weight: 600; text-transform: uppercase; margin-top: 0.25rem;">Successful Registrations</p>
        </div>
        <div>
            <h3 style="font-size: 2.5rem; font-weight: 800; color: #fff;"><?php echo $pdo->query("SELECT DISTINCT COUNT(college) FROM participants")->fetchColumn(); ?></h3>
            <p style="opacity: 0.8; font-size: 0.85rem; font-weight: 600; text-transform: uppercase; margin-top: 0.25rem;">Colleges Engaged</p>
        </div>
    </div>
</section>

<?php require_once '../includes/footer.php'; ?>
