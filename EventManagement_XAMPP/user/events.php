<?php
// user/events.php
// Dynamic Event Catalog with Filters & Pagination - Smart Event Management System

require_once '../config/database.php';
require_once '../includes/header.php';

$pdo = getDatabaseConnection();

// Set Pagination Variables
$limit = 6; // events per page
$page = isset($_GET['page']) && is_numeric($_GET['page']) ? (int)$_GET['page'] : 1;
if ($page < 1) $page = 1;
$offset = ($page - 1) * $limit;

// Search Filters & Sorting Query construction
$search_query = "";
$params = [];
$conditions = [];

// Filter by search text
if (!empty($_GET['search'])) {
    $search = trim($_GET['search']);
    $conditions[] = "(name LIKE :search_name OR category LIKE :search_category OR venue LIKE :search_venue OR organizer LIKE :search_org)";
    $params['search_name'] = "%$search%";
    $params['search_category'] = "%$search%";
    $params['search_venue'] = "%$search%";
    $params['search_org'] = "%$search%";
}

// Specific Category Filter
if (!empty($_GET['category'])) {
    $conditions[] = "category = :category";
    $params['category'] = $_GET['category'];
}

// Specific Date Filter
if (!empty($_GET['date'])) {
    $conditions[] = "event_date = :event_date";
    $params['event_date'] = $_GET['date'];
}

// Build WHERE Clause
$where_clause = "";
if (count($conditions) > 0) {
    $where_clause = "WHERE " . implode(" AND ", $conditions);
}

// Sorting
$sort_by = "event_date";
$order = "ASC";
if (isset($_GET['sort'])) {
    if ($_GET['sort'] === 'name_asc') {
        $sort_by = "name";
        $order = "ASC";
    } elseif ($_GET['sort'] === 'name_desc') {
        $sort_by = "name";
        $order = "DESC";
    } elseif ($_GET['sort'] === 'date_desc') {
        $sort_by = "event_date";
        $order = "DESC";
    }
}

// Fetch Count for Pagination
$count_sql = "SELECT COUNT(*) FROM events $where_clause";
$count_stmt = $pdo->prepare($count_sql);
$count_stmt->execute($params);
$total_rows = $count_stmt->fetchColumn();
$total_pages = ceil($total_rows / $limit);

// Fetch Paginated Records
$sql = "SELECT * FROM events $where_clause ORDER BY $sort_by $order LIMIT $limit OFFSET $offset";
$stmt = $pdo->prepare($sql);
$stmt->execute($params);
$events = $stmt->fetchAll();

// Fetch unique categories for filter dropdown
$categories_stmt = $pdo->query("SELECT DISTINCT category FROM events WHERE category != ''");
$categories = $categories_stmt->fetchAll(PDO::FETCH_COLUMN);
?>

<!-- SEARCH AND FILTER CONTROLS -->
<section class="search-filter-card" id="events-list" style="margin-top: 1.5rem;">
    <h2 style="font-family: var(--font-display); font-size: 1.5rem; font-weight: 800; margin-bottom: 1.25rem;"><i class="fa-solid fa-filter text-blue"></i> Filter Campus Events</h2>
    <form action="events.php#events-list" method="GET" class="search-form">
        <div class="form-group">
            <label for="search">Search Keywords</label>
            <input type="text" name="search" id="search" class="form-control" placeholder="Event Name, Category, Venue..." value="<?php echo isset($_GET['search']) ? htmlspecialchars($_GET['search']) : ''; ?>">
        </div>

        <div class="form-group">
            <label for="category">Category</label>
            <select name="category" id="category" class="form-control">
                <option value="">All Categories</option>
                <?php foreach ($categories as $cat): ?>
                    <option value="<?php echo htmlspecialchars($cat); ?>" <?php echo (isset($_GET['category']) && $_GET['category'] === $cat) ? 'selected' : ''; ?>>
                        <?php echo htmlspecialchars($cat); ?>
                    </option>
                <?php endforeach; ?>
            </select>
        </div>

        <div class="form-group">
            <label for="date">Specific Date</label>
            <input type="date" name="date" id="date" class="form-control" value="<?php echo isset($_GET['date']) ? htmlspecialchars($_GET['date']) : ''; ?>">
        </div>

        <div class="form-group">
            <label for="sort">Sort By</label>
            <select name="sort" id="sort" class="form-control" onchange="this.form.submit()">
                <option value="date_asc" <?php echo (isset($_GET['sort']) && $_GET['sort'] === 'date_asc') ? 'selected' : ''; ?>>Upcoming Date</option>
                <option value="date_desc" <?php echo (isset($_GET['sort']) && $_GET['sort'] === 'date_desc') ? 'selected' : ''; ?>>Latest Added</option>
                <option value="name_asc" <?php echo (isset($_GET['sort']) && $_GET['sort'] === 'name_asc') ? 'selected' : ''; ?>>Alphabetical (A-Z)</option>
                <option value="name_desc" <?php echo (isset($_GET['sort']) && $_GET['sort'] === 'name_desc') ? 'selected' : ''; ?>>Alphabetical (Z-A)</option>
            </select>
        </div>
        
        <div style="grid-column: span 4; display: flex; justify-content: flex-end; gap: 0.5rem; margin-top: 0.5rem;">
            <button type="submit" class="btn btn-primary"><i class="fa-solid fa-magnifying-glass"></i> Filter Search</button>
            <?php if (!empty($_GET['search']) || !empty($_GET['category']) || !empty($_GET['date']) || !empty($_GET['sort'])): ?>
                <a href="events.php" class="btn btn-secondary"><i class="fa-solid fa-rotate-left"></i> Reset</a>
            <?php endif; ?>
        </div>
    </form>
</section>

<!-- EVENTS DISPLAY GRID -->
<section class="events-section">
    <div class="section-header">
        <h2 class="section-title">Available Events (<?php echo $total_rows; ?>)</h2>
    </div>

    <?php if (count($events) === 0): ?>
        <div class="alert alert-danger" style="text-align: center; justify-content: center; padding: 3rem;">
            <div>
                <i class="fa-solid fa-triangle-exclamation" style="font-size: 2rem; margin-bottom: 1rem; display: block; color: var(--error);"></i>
                No events matched your search filters. Try clearing inputs or refining terms!
            </div>
        </div>
    <?php else: ?>
        <div class="events-grid">
            <?php foreach ($events as $event): ?>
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
                            <div class="meta-item">
                                <i class="fa-solid fa-circle-info"></i>
                                <span><strong>Status:</strong> 
                                    <span class="event-status status-<?php echo strtolower($event['status']); ?>">
                                        <?php echo $event['status']; ?>
                                    </span>
                                </span>
                            </div>
                        </div>

                        <div class="event-card-actions">
                            <?php if ($event['status'] === 'Active'): ?>
                                <a href="register.php?event_id=<?php echo $event['event_id']; ?>" class="btn btn-primary" style="width: 100%; justify-content: center;">
                                    <i class="fa-solid fa-user-plus"></i> Register Now
                                </a>
                            <?php else: ?>
                                <button class="btn btn-secondary" style="width: 100%; justify-content: center;" disabled>
                                    <i class="fa-solid fa-ban"></i> Registrations Closed
                                </button>
                            <?php endif; ?>
                        </div>
                    </div>
                </div>
            <?php endforeach; ?>
        </div>

        <!-- PAGINATION SYSTEM -->
        <?php if ($total_pages > 1): ?>
            <div class="pagination">
                <?php if ($page > 1): ?>
                    <a href="events.php?page=<?php echo $page - 1; ?>&search=<?php echo urlencode(isset($_GET['search'])?$_GET['search']:''); ?>&category=<?php echo urlencode(isset($_GET['category'])?$_GET['category']:''); ?>&date=<?php echo urlencode(isset($_GET['date'])?$_GET['date']:''); ?>&sort=<?php echo urlencode(isset($_GET['sort'])?$_GET['sort']:''); ?>#events-list" class="page-btn">&laquo; Prev</a>
                <?php endif; ?>

                <?php for ($i = 1; $i <= $total_pages; $i++): ?>
                    <a href="events.php?page=<?php echo $i; ?>&search=<?php echo urlencode(isset($_GET['search'])?$_GET['search']:''); ?>&category=<?php echo urlencode(isset($_GET['category'])?$_GET['category']:''); ?>&date=<?php echo urlencode(isset($_GET['date'])?$_GET['date']:''); ?>&sort=<?php echo urlencode(isset($_GET['sort'])?$_GET['sort']:''); ?>#events-list" class="page-btn <?php echo ($page === $i) ? 'active' : ''; ?>">
                        <?php echo $i; ?>
                    </a>
                <?php endfor; ?>

                <?php if ($page < $total_pages): ?>
                    <a href="events.php?page=<?php echo $page + 1; ?>&search=<?php echo urlencode(isset($_GET['search'])?$_GET['search']:''); ?>&category=<?php echo urlencode(isset($_GET['category'])?$_GET['category']:''); ?>&date=<?php echo urlencode(isset($_GET['date'])?$_GET['date']:''); ?>&sort=<?php echo urlencode(isset($_GET['sort'])?$_GET['sort']:''); ?>#events-list" class="page-btn">Next &raquo;</a>
                <?php endif; ?>
            </div>
        <?php endif; ?>

    <?php endif; ?>
</section>

<?php require_once '../includes/footer.php'; ?>
