<?php
// admin/participants.php
// View and Manage Registered Participants - Smart Event Management System

require_once '../config/database.php';
require_once '../includes/header.php';

// Protect page
checkAdminAuth();

$pdo = getDatabaseConnection();

// Set Pagination
$limit = 10;
$page = isset($_GET['page']) && is_numeric($_GET['page']) ? (int)$_GET['page'] : 1;
if ($page < 1) $page = 1;
$offset = ($page - 1) * $limit;

// Search filters
$conditions = [];
$params = [];

// Filter by search keyword
if (!empty($_GET['search'])) {
    $search = trim($_GET['search']);
    $conditions[] = "(p.name LIKE :search_name OR p.email LIKE :search_email OR p.phone LIKE :search_phone OR p.college LIKE :search_college OR p.department LIKE :search_dept)";
    $params['search_name'] = "%$search%";
    $params['search_email'] = "%$search%";
    $params['search_phone'] = "%$search%";
    $params['search_college'] = "%$search%";
    $params['search_dept'] = "%$search%";
}

// Filter by specific Event ID
if (!empty($_GET['event_id'])) {
    $conditions[] = "p.registered_event = :event_id";
    $params['event_id'] = $_GET['event_id'];
}

$where_clause = "";
if (count($conditions) > 0) {
    $where_clause = "WHERE " . implode(" AND ", $conditions);
}

// Fetch count
$count_sql = "SELECT COUNT(*) FROM participants p $where_clause";
$count_stmt = $pdo->prepare($count_sql);
$count_stmt->execute($params);
$total_rows = $count_stmt->fetchColumn();
$total_pages = ceil($total_rows / $limit);

// Fetch joined participant list
$sql = "SELECT p.*, e.name AS event_name 
        FROM participants p 
        JOIN events e ON p.registered_event = e.event_id 
        $where_clause 
        ORDER BY p.id DESC LIMIT $limit OFFSET $offset";

$stmt = $pdo->prepare($sql);
$stmt->execute($params);
$participants = $stmt->fetchAll();

// Fetch list of active events for filter dropdown
$events_dropdown = $pdo->query("SELECT event_id, name FROM events ORDER BY name ASC")->fetchAll();
?>

<div class="admin-container">
    
    <!-- ADMIN SIDEBAR -->
    <?php include_once '../includes/sidebar.php'; ?>

    <!-- ADMIN WORKSPACE -->
    <section class="admin-workspace">
        
        <?php if (isset($_GET['success']) && $_GET['success'] === 'deleted'): ?>
            <div class="alert alert-success">
                <i class="fa-solid fa-circle-check"></i>
                Participant registration removed successfully.
            </div>
        <?php endif; ?>

        <div class="section-header" style="margin-bottom: 1.5rem;">
            <h2 class="section-title">Participant Registrations (<?php echo $total_rows; ?>)</h2>
            <button onclick="window.print()" class="btn btn-secondary"><i class="fa-solid fa-print"></i> Export Roster List</button>
        </div>

        <!-- SEARCH AND EVENT FILTERS BAR -->
        <div class="search-filter-card" style="padding: 1rem; margin-bottom: 1.5rem;">
            <form action="participants.php" method="GET" style="display: flex; gap: 1rem; align-items: center; flex-wrap: wrap;">
                <div style="flex: 1; min-width: 250px;">
                    <input type="text" name="search" class="form-control" placeholder="Search by Name, Email, College, Phone..." value="<?php echo isset($_GET['search']) ? htmlspecialchars($_GET['search']) : ''; ?>">
                </div>

                <div style="width: 220px;">
                    <select name="event_id" class="form-control" onchange="this.form.submit()">
                        <option value="">-- All Registered Events --</option>
                        <?php foreach ($events_dropdown as $ev): ?>
                            <option value="<?php echo $ev['event_id']; ?>" <?php echo (isset($_GET['event_id']) && $_GET['event_id'] === $ev['event_id']) ? 'selected' : ''; ?>>
                                <?php echo htmlspecialchars($ev['name']); ?>
                            </option>
                        <?php endforeach; ?>
                    </select>
                </div>

                <button type="submit" class="btn btn-primary" style="padding: 0.65rem 1.25rem;"><i class="fa-solid fa-magnifying-glass"></i> Filter</button>
                
                <?php if (!empty($_GET['search']) || !empty($_GET['event_id'])): ?>
                    <a href="participants.php" class="btn btn-secondary" style="padding: 0.65rem 1.25rem;">Clear</a>
                <?php endif; ?>
            </form>
        </div>

        <!-- REGISTRANTS TABLE -->
        <?php if (count($participants) === 0): ?>
            <div class="alert alert-danger" style="text-align: center; justify-content: center; padding: 2rem;">
                <i class="fa-solid fa-circle-exclamation"></i> No registered participants match current filter metrics.
            </div>
        <?php else: ?>
            <div class="table-responsive" id="print-area">
                <table class="custom-table">
                    <thead>
                        <tr>
                            <th>Reg ID</th>
                            <th>Full Name</th>
                            <th>Contact Info</th>
                            <th>College & Dept</th>
                            <th>Year / Gender</th>
                            <th>Registered Event</th>
                            <th>Registration Date</th>
                            <th class="no-print">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        <?php foreach ($participants as $part): ?>
                            <tr>
                                <td><strong style="font-family: monospace; font-size: 0.85rem;"><?php echo htmlspecialchars($part['participant_id']); ?></strong></td>
                                <td><strong><?php echo htmlspecialchars($part['name']); ?></strong></td>
                                <td>
                                    <small><i class="fa-regular fa-envelope"></i> <?php echo htmlspecialchars($part['email']); ?><br>
                                    <i class="fa-solid fa-phone"></i> <?php echo htmlspecialchars($part['phone']); ?></small>
                                </td>
                                <td>
                                    <small><strong>College:</strong> <?php echo htmlspecialchars($part['college']); ?><br>
                                    <strong>Dept:</strong> <?php echo htmlspecialchars($part['department']); ?></small>
                                </td>
                                <td>
                                    <small><?php echo htmlspecialchars($part['year']); ?><br>
                                    Gender: <?php echo htmlspecialchars($part['gender']); ?></small>
                                </td>
                                <td><strong style="color: var(--primary);"><?php echo htmlspecialchars($part['event_name']); ?></strong></td>
                                <td><small><?php echo date('M d, Y h:i A', strtotime($part['registration_date'])); ?></small></td>
                                <td class="no-print">
                                    <a href="delete_participant.php?id=<?php echo $part['id']; ?>" 
                                       class="btn-icon btn-icon-delete" 
                                       title="Delete Participant" 
                                       onclick="return confirm('WARNING: Are you sure you want to delete this participant registration? This action is permanent!')">
                                        <i class="fa-solid fa-trash"></i>
                                    </a>
                                </td>
                            </tr>
                        <?php endforeach; ?>
                    </tbody>
                </table>
            </div>

            <!-- PAGINATION -->
            <?php if ($total_pages > 1): ?>
                <div class="pagination no-print" style="justify-content: flex-end;">
                    <?php if ($page > 1): ?>
                        <a href="participants.php?page=<?php echo $page - 1; ?>&search=<?php echo urlencode(isset($_GET['search'])?$_GET['search']:''); ?>&event_id=<?php echo urlencode(isset($_GET['event_id'])?$_GET['event_id']:''); ?>" class="page-btn">&laquo;</a>
                    <?php endif; ?>

                    <?php for ($i = 1; $i <= $total_pages; $i++): ?>
                        <a href="participants.php?page=<?php echo $i; ?>&search=<?php echo urlencode(isset($_GET['search'])?$_GET['search']:''); ?>&event_id=<?php echo urlencode(isset($_GET['event_id'])?$_GET['event_id']:''); ?>" class="page-btn <?php echo ($page === $i) ? 'active' : ''; ?>"><?php echo $i; ?></a>
                    <?php endfor; ?>

                    <?php if ($page < $total_pages): ?>
                        <a href="participants.php?page=<?php echo $page + 1; ?>&search=<?php echo urlencode(isset($_GET['search'])?$_GET['search']:''); ?>&event_id=<?php echo urlencode(isset($_GET['event_id'])?$_GET['event_id']:''); ?>" class="page-btn">&raquo;</a>
                    <?php endif; ?>
                </div>
            <?php endif; ?>

        <?php endif; ?>

    </section>

</div>

<style>
@media print {
    body * {
        visibility: hidden;
    }
    #print-area, #print-area * {
        visibility: visible;
    }
    #print-area {
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;
    }
    .no-print {
        display: none !important;
    }
}
</style>

<?php require_once '../includes/footer.php'; ?>
