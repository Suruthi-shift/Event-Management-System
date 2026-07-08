<?php
// admin/events.php
// Admin Manage Events Page - Smart Event Management System

require_once '../config/database.php';
require_once '../includes/header.php';

// Protect page
checkAdminAuth();

$pdo = getDatabaseConnection();

// Set Pagination
$limit = 5;
$page = isset($_GET['page']) && is_numeric($_GET['page']) ? (int)$_GET['page'] : 1;
if ($page < 1) $page = 1;
$offset = ($page - 1) * $limit;

// Search query logic
$conditions = [];
$params = [];

if (!empty($_GET['search'])) {
    $search = trim($_GET['search']);
    $conditions[] = "(name LIKE :search_name OR category LIKE :search_cat OR venue LIKE :search_venue OR organizer LIKE :search_org)";
    $params['search_name'] = "%$search%";
    $params['search_cat'] = "%$search%";
    $params['search_venue'] = "%$search%";
    $params['search_org'] = "%$search%";
}

$where_clause = "";
if (count($conditions) > 0) {
    $where_clause = "WHERE " . implode(" AND ", $conditions);
}

// Sorting logic
$sort_by = "id";
$order = "DESC";
if (isset($_GET['sort'])) {
    if ($_GET['sort'] === 'date_asc') { $sort_by = "event_date"; $order = "ASC"; }
    elseif ($_GET['sort'] === 'date_desc') { $sort_by = "event_date"; $order = "DESC"; }
    elseif ($_GET['sort'] === 'name_asc') { $sort_by = "name"; $order = "ASC"; }
    elseif ($_GET['sort'] === 'name_desc') { $sort_by = "name"; $order = "DESC"; }
}

// Fetch total records count
$count_stmt = $pdo->prepare("SELECT COUNT(*) FROM events $where_clause");
$count_stmt->execute($params);
$total_rows = $count_stmt->fetchColumn();
$total_pages = ceil($total_rows / $limit);

// Fetch paginated events
$sql = "SELECT * FROM events $where_clause ORDER BY $sort_by $order LIMIT $limit OFFSET $offset";
$stmt = $pdo->prepare($sql);
$stmt->execute($params);
$events = $stmt->fetchAll();
?>

<div class="admin-container">
    
    <!-- ADMIN SIDEBAR -->
    <?php include_once '../includes/sidebar.php'; ?>

    <!-- ADMIN WORKSPACE -->
    <section class="admin-workspace">
        
        <!-- Alerts notification checker -->
        <?php if (isset($_GET['success'])): ?>
            <?php if ($_GET['success'] === 'created'): ?>
                <div class="alert alert-success"><i class="fa-solid fa-circle-check"></i> Event created successfully!</div>
            <?php elseif ($_GET['success'] === 'updated'): ?>
                <div class="alert alert-success"><i class="fa-solid fa-circle-check"></i> Event details updated successfully!</div>
            <?php elseif ($_GET['success'] === 'deleted'): ?>
                <div class="alert alert-success"><i class="fa-solid fa-circle-check"></i> Event deleted successfully!</div>
            <?php endif; ?>
        <?php endif; ?>

        <div class="section-header" style="margin-bottom: 1.5rem;">
            <h2 class="section-title">Manage Events (<?php echo $total_rows; ?>)</h2>
            <a href="add_event.php" class="btn btn-primary"><i class="fa-solid fa-plus"></i> Create Event</a>
        </div>

        <!-- Mini Search Bar -->
        <div class="search-filter-card" style="padding: 1rem; margin-bottom: 1.5rem;">
            <form action="events.php" method="GET" style="display: flex; gap: 1rem; align-items: center; justify-content: space-between;">
                <div style="display: flex; gap: 1rem; align-items: center; flex: 1;">
                    <input type="text" name="search" class="form-control" placeholder="Search events by Name, Category, Venue..." value="<?php echo isset($_GET['search']) ? htmlspecialchars($_GET['search']) : ''; ?>" style="max-width: 400px;">
                    <button type="submit" class="btn btn-primary" style="padding: 0.5rem 1rem;"><i class="fa-solid fa-magnifying-glass"></i> Search</button>
                    <?php if (!empty($_GET['search'])): ?>
                        <a href="events.php" class="btn btn-secondary" style="padding: 0.5rem 1rem;">Clear</a>
                    <?php endif; ?>
                </div>

                <select name="sort" class="form-control" onchange="this.form.submit()" style="max-width: 200px;">
                    <option value="id_desc" <?php echo (isset($_GET['sort']) && $_GET['sort'] === 'id_desc') ? 'selected' : ''; ?>>Latest Added</option>
                    <option value="date_asc" <?php echo (isset($_GET['sort']) && $_GET['sort'] === 'date_asc') ? 'selected' : ''; ?>>Event Date (Asc)</option>
                    <option value="date_desc" <?php echo (isset($_GET['sort']) && $_GET['sort'] === 'date_desc') ? 'selected' : ''; ?>>Event Date (Desc)</option>
                    <option value="name_asc" <?php echo (isset($_GET['sort']) && $_GET['sort'] === 'name_asc') ? 'selected' : ''; ?>>Name (A-Z)</option>
                </select>
            </form>
        </div>

        <!-- EVENTS LIST TABLE -->
        <?php if (count($events) === 0): ?>
            <div class="alert alert-danger" style="text-align: center; justify-content: center; padding: 2rem;">
                <i class="fa-solid fa-circle-info"></i> No events found matching query. Use 'Create Event' to populate.
            </div>
        <?php else: ?>
            <div class="table-responsive">
                <table class="custom-table">
                    <thead>
                        <tr>
                            <th>Poster</th>
                            <th>ID</th>
                            <th>Event Name</th>
                            <th>Category</th>
                            <th>Date / Timings</th>
                            <th>Venue</th>
                            <th>Max slots</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        <?php foreach ($events as $event): ?>
                            <tr>
                                <td>
                                    <?php $p_img = !empty($event['poster_image']) ? (strpos($event['poster_image'], 'assets/uploads/') === 0 ? $prefix . $event['poster_image'] : $event['poster_image']) : 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&q=80&w=150'; ?>
                                    <img src="<?php echo htmlspecialchars($p_img); ?>" style="width: 50px; height: 35px; object-fit: cover; border-radius: 4px; border: 1px solid var(--border);" onerror="this.src='https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&q=80&w=150'">
                                </td>
                                <td><strong style="font-family: monospace; font-size: 0.85rem;"><?php echo htmlspecialchars($event['event_id']); ?></strong></td>
                                <td><strong><?php echo htmlspecialchars($event['name']); ?></strong></td>
                                <td><span style="font-size: 0.8rem; background-color: var(--primary-light); color: var(--primary); padding: 0.2rem 0.5rem; border-radius: 4px; font-weight: 600;"><?php echo htmlspecialchars($event['category']); ?></span></td>
                                <td>
                                    <small><?php echo date('M d, Y', strtotime($event['event_date'])); ?><br>
                                    <?php echo date('h:i A', strtotime($event['start_time'])); ?> - <?php echo date('h:i A', strtotime($event['end_time'])); ?></small>
                                </td>
                                <td><small><?php echo htmlspecialchars($event['venue']); ?></small></td>
                                <td><?php echo $event['max_participants']; ?></td>
                                <td><span class="event-status status-<?php echo strtolower($event['status']); ?>"><?php echo $event['status']; ?></span></td>
                                <td>
                                    <div class="action-buttons">
                                        <a href="edit_event.php?id=<?php echo $event['id']; ?>" class="btn-icon btn-icon-edit" title="Edit Event Details"><i class="fa-solid fa-pen-to-square"></i></a>
                                        <a href="delete_event.php?id=<?php echo $event['id']; ?>" class="btn-icon btn-icon-delete" title="Delete Event" onclick="return confirm('WARNING: Are you sure you want to delete this event? Deleting will remove all registered participants too!')"><i class="fa-solid fa-trash-can"></i></a>
                                    </div>
                                </td>
                            </tr>
                        <?php endforeach; ?>
                    </tbody>
                </table>
            </div>

            <!-- PAGINATION -->
            <?php if ($total_pages > 1): ?>
                <div class="pagination" style="justify-content: flex-end;">
                    <?php if ($page > 1): ?>
                        <a href="events.php?page=<?php echo $page - 1; ?>&search=<?php echo urlencode(isset($_GET['search'])?$_GET['search']:''); ?>&sort=<?php echo urlencode(isset($_GET['sort'])?$_GET['sort']:''); ?>" class="page-btn">&laquo;</a>
                    <?php endif; ?>

                    <?php for ($i = 1; $i <= $total_pages; $i++): ?>
                        <a href="events.php?page=<?php echo $i; ?>&search=<?php echo urlencode(isset($_GET['search'])?$_GET['search']:''); ?>&sort=<?php echo urlencode(isset($_GET['sort'])?$_GET['sort']:''); ?>" class="page-btn <?php echo ($page === $i) ? 'active' : ''; ?>"><?php echo $i; ?></a>
                    <?php endfor; ?>

                    <?php if ($page < $total_pages): ?>
                        <a href="events.php?page=<?php echo $page + 1; ?>&search=<?php echo urlencode(isset($_GET['search'])?$_GET['search']:''); ?>&sort=<?php echo urlencode(isset($_GET['sort'])?$_GET['sort']:''); ?>" class="page-btn">&raquo;</a>
                    <?php endif; ?>
                </div>
            <?php endif; ?>

        <?php endif; ?>

    </section>

</div>

<?php require_once '../includes/footer.php'; ?>
