<?php
// admin/edit_event.php
// Edit/Update Event Panel - Smart Event Management System

require_once '../config/database.php';
require_once '../includes/header.php';

// Protect page
checkAdminAuth();

$pdo = getDatabaseConnection();

$id = isset($_GET['id']) && is_numeric($_GET['id']) ? (int)$_GET['id'] : 0;

if ($id <= 0) {
    header("Location: events.php");
    exit;
}

// Fetch current event details
$stmt = $pdo->prepare("SELECT * FROM events WHERE id = :id LIMIT 1");
$stmt->execute(['id' => $id]);
$event = $stmt->fetch();

if (!$event) {
    header("Location: events.php");
    exit;
}

$errors = [];
$success_msg = "";

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    // Collect & sanitize input data
    $name = trim($_POST['name'] ?? '');
    $category = trim($_POST['category'] ?? '');
    $description = trim($_POST['description'] ?? '');
    $venue = trim($_POST['venue'] ?? '');
    $organizer = trim($_POST['organizer'] ?? '');
    $event_date = trim($_POST['event_date'] ?? '');
    $start_time = trim($_POST['start_time'] ?? '');
    $end_time = trim($_POST['end_time'] ?? '');
    $max_participants = trim($_POST['max_participants'] ?? '');
    $registration_deadline = trim($_POST['registration_deadline'] ?? '');
    $status = trim($_POST['status'] ?? 'Active');

    // Input Validations
    if (empty($name)) $errors[] = "Event Name is required.";
    if (empty($category)) $errors[] = "Please select a Category.";
    if (empty($description)) $errors[] = "Event Description is required.";
    if (empty($venue)) $errors[] = "Venue location is required.";
    if (empty($organizer)) $errors[] = "Organizer name is required.";
    if (empty($event_date)) $errors[] = "Event Date is required.";
    if (empty($start_time)) $errors[] = "Start Time is required.";
    if (empty($end_time)) $errors[] = "End Time is required.";
    if (empty($max_participants) || !is_numeric($max_participants) || (int)$max_participants <= 0) {
        $errors[] = "Maximum Participants must be a positive integer.";
    }
    if (empty($registration_deadline)) $errors[] = "Registration Deadline is required.";

    // Logical validations
    if (!empty($event_date) && !empty($registration_deadline)) {
        if ($registration_deadline > $event_date) {
            $errors[] = "Registration deadline must be on or before the Event Date.";
        }
    }

    if (!empty($start_time) && !empty($end_time)) {
        if ($start_time >= $end_time) {
            $errors[] = "End Time must be strictly after the Start Time.";
        }
    }

    // Keep original poster url by default
    $poster_url = $event['poster_image'];

    // Handle File Upload replacing the previous one
    if (isset($_FILES['poster_image']) && $_FILES['poster_image']['error'] === UPLOAD_ERR_OK) {
        $fileTmpPath = $_FILES['poster_image']['tmp_name'];
        $fileName = $_FILES['poster_image']['name'];
        $fileSize = $_FILES['poster_image']['size'];
        $fileNameCmps = explode(".", $fileName);
        $fileExtension = strtolower(end($fileNameCmps));

        $allowedExtensions = ['jpg', 'jpeg', 'png', 'webp'];

        if (in_array($fileExtension, $allowedExtensions)) {
            if ($fileSize < 5000000) {
                $uploadFileDir = '../assets/uploads/';
                if (!is_dir($uploadFileDir)) {
                    mkdir($uploadFileDir, 0755, true);
                }

                $newFileName = 'poster_' . time() . '_' . md5(rand()) . '.' . $fileExtension;
                $dest_path = $uploadFileDir . $newFileName;

                if (move_uploaded_file($fileTmpPath, $dest_path)) {
                    // Delete previous local file upload if it exists
                    if (!empty($event['poster_image']) && strpos($event['poster_image'], 'assets/uploads/') !== false) {
                        $oldFilePath = '../' . $event['poster_image'];
                        if (file_exists($oldFilePath)) {
                            unlink($oldFilePath);
                        }
                    }
                    $poster_url = 'assets/uploads/' . $newFileName;
                } else {
                    $errors[] = "Error moving uploaded file.";
                }
            } else {
                $errors[] = "Image exceeds maximum allowed size (5MB).";
            }
        } else {
            $errors[] = "Invalid image extension. Allowed: JPG, JPEG, PNG, WEBP";
        }
    } elseif (isset($_POST['poster_image_url']) && !empty($_POST['poster_image_url'])) {
        $poster_url = filter_var($_POST['poster_image_url'], FILTER_SANITIZE_URL);
    }

    // Update database row
    if (empty($errors)) {
        try {
            $update_sql = "UPDATE events SET 
                            name = :name, 
                            category = :category, 
                            description = :description, 
                            venue = :venue, 
                            organizer = :organizer, 
                            event_date = :event_date, 
                            start_time = :start_time, 
                            end_time = :end_time, 
                            max_participants = :max, 
                            registration_deadline = :deadline, 
                            status = :status, 
                            poster_image = :poster 
                           WHERE id = :id";
            
            $stmt = $pdo->prepare($update_sql);
            $stmt->execute([
                'name' => $name,
                'category' => $category,
                'description' => $description,
                'venue' => $venue,
                'organizer' => $organizer,
                'event_date' => $event_date,
                'start_time' => $start_time,
                'end_time' => $end_time,
                'max' => (int)$max_participants,
                'deadline' => $registration_deadline,
                'status' => $status,
                'poster' => $poster_url,
                'id' => $id
            ]);

            // Redirect back with success message
            header("Location: events.php?success=updated");
            exit;

        } catch (PDOException $e) {
            $errors[] = "Database update failed: " . $e->getMessage();
        }
    }
}
?>

<div class="admin-container">
    
    <!-- SIDEBAR -->
    <?php include_once '../includes/sidebar.php'; ?>

    <!-- WORKSPACE PANEL -->
    <section class="admin-workspace">
        
        <div class="section-header" style="margin-bottom: 1.5rem;">
            <h2 class="section-title">Edit Event Details: <span class="text-blue"><?php echo htmlspecialchars($event['event_id']); ?></span></h2>
            <a href="events.php" class="btn btn-secondary"><i class="fa-solid fa-arrow-left"></i> Back to Grid</a>
        </div>

        <?php if (!empty($errors)): ?>
            <div class="alert alert-danger" style="display: block;">
                <p style="font-weight: 700; margin-bottom: 0.5rem;"><i class="fa-solid fa-triangle-exclamation"></i> Correct form errors:</p>
                <ul style="margin-left: 1.5rem; font-size: 0.9rem;">
                    <?php foreach ($errors as $err): ?>
                        <li><?php echo htmlspecialchars($err); ?></li>
                    <?php endforeach; ?>
                </ul>
            </div>
        <?php endif; ?>

        <div style="background-color: var(--white); border: 1px solid var(--border); border-radius: var(--radius); padding: 2rem; box-shadow: var(--shadow);">
            <form action="edit_event.php?id=<?php echo $event['id']; ?>" method="POST" enctype="multipart/form-data" id="eventForm">
                
                <div class="form-grid-2">
                    <div class="form-group">
                        <label for="name">Event Name <span style="color: var(--error);">*</span></label>
                        <input type="text" name="name" id="name" class="form-control" required value="<?php echo htmlspecialchars($event['name']); ?>">
                    </div>

                    <div class="form-group">
                        <label for="category">Event Category <span style="color: var(--error);">*</span></label>
                        <select name="category" id="category" class="form-control" required>
                            <option value="Technical" <?php echo ($event['category'] === 'Technical') ? 'selected' : ''; ?>>Technical</option>
                            <option value="Cultural" <?php echo ($event['category'] === 'Cultural') ? 'selected' : ''; ?>>Cultural</option>
                            <option value="Sports" <?php echo ($event['category'] === 'Sports') ? 'selected' : ''; ?>>Sports</option>
                            <option value="Workshop" <?php echo ($event['category'] === 'Workshop') ? 'selected' : ''; ?>>Workshop</option>
                            <option value="Seminar" <?php echo ($event['category'] === 'Seminar') ? 'selected' : ''; ?>>Seminar</option>
                        </select>
                    </div>
                </div>

                <div class="form-group" style="margin-bottom: 1.25rem;">
                    <label for="description">Event Description <span style="color: var(--error);">*</span></label>
                    <textarea name="description" id="description" class="form-control" rows="4" required><?php echo htmlspecialchars($event['description']); ?></textarea>
                </div>

                <div class="form-grid-2">
                    <div class="form-group">
                        <label for="venue">Event Venue Location <span style="color: var(--error);">*</span></label>
                        <input type="text" name="venue" id="venue" class="form-control" required value="<?php echo htmlspecialchars($event['venue']); ?>">
                    </div>

                    <div class="form-group">
                        <label for="organizer">Organizer Committee / Dept <span style="color: var(--error);">*</span></label>
                        <input type="text" name="organizer" id="organizer" class="form-control" required value="<?php echo htmlspecialchars($event['organizer']); ?>">
                    </div>
                </div>

                <div class="form-grid-2">
                    <div class="form-group">
                        <label for="event_date">Event Date <span style="color: var(--error);">*</span></label>
                        <input type="date" name="event_date" id="event_date" class="form-control" required value="<?php echo $event['event_date']; ?>">
                    </div>

                    <div class="form-group">
                        <label for="registration_deadline">Registration Deadline <span style="color: var(--error);">*</span></label>
                        <input type="date" name="registration_deadline" id="registration_deadline" class="form-control" required value="<?php echo $event['registration_deadline']; ?>">
                    </div>
                </div>

                <div class="form-grid-2">
                    <div class="form-group">
                        <label for="start_time">Start Time <span style="color: var(--error);">*</span></label>
                        <input type="time" name="start_time" id="start_time" class="form-control" required value="<?php echo $event['start_time']; ?>">
                    </div>

                    <div class="form-group">
                        <label for="end_time">End Time <span style="color: var(--error);">*</span></label>
                        <input type="time" name="end_time" id="end_time" class="form-control" required value="<?php echo $event['end_time']; ?>">
                    </div>
                </div>

                <div class="form-grid-2">
                    <div class="form-group">
                        <label for="max_participants">Maximum Limit of Participants <span style="color: var(--error);">*</span></label>
                        <input type="number" name="max_participants" id="max_participants" class="form-control" min="1" required value="<?php echo $event['max_participants']; ?>">
                    </div>

                    <div class="form-group">
                        <label for="status">Event Status</label>
                        <select name="status" id="status" class="form-control">
                            <option value="Active" <?php echo ($event['status'] === 'Active') ? 'selected' : ''; ?>>Active</option>
                            <option value="Completed" <?php echo ($event['status'] === 'Completed') ? 'selected' : ''; ?>>Completed</option>
                            <option value="Cancelled" <?php echo ($event['status'] === 'Cancelled') ? 'selected' : ''; ?>>Cancelled</option>
                        </select>
                    </div>
                </div>

                <!-- Poster Banner -->
                <div style="background-color: var(--gray-light); border: 1px dashed var(--border); padding: 1.5rem; border-radius: 8px; margin-top: 1.5rem; margin-bottom: 1.5rem;">
                    <h4 style="font-size: 0.95rem; font-weight: 700; margin-bottom: 0.5rem;"><i class="fa-solid fa-image text-blue"></i> Event Poster Banner Replacement</h4>
                    
                    <div style="display: flex; gap: 1.5rem; align-items: center; margin-bottom: 1rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border);">
                        <div style="width: 100px; height: 60px; border-radius: 4px; overflow: hidden; background-color: #f1f5f9; border: 1px solid var(--border);">
                            <?php $curr_poster = !empty($event['poster_image']) ? (strpos($event['poster_image'], 'assets/uploads/') === 0 ? '../' . $event['poster_image'] : $event['poster_image']) : 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&q=80&w=200'; ?>
                            <img src="<?php echo htmlspecialchars($curr_poster); ?>" style="width: 100%; height: 100%; object-fit: cover;" onerror="this.src='https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&q=80&w=200'">
                        </div>
                        <div>
                            <span style="font-size: 0.8rem; font-weight: 700; color: var(--gray-dark);">Current Banner Poster Active</span>
                            <p style="font-size: 0.75rem; color: #64748b; margin-top: 0.15rem; word-break: break-all; max-width: 450px;"><?php echo htmlspecialchars($event['poster_image']); ?></p>
                        </div>
                    </div>

                    <div class="form-grid-2">
                        <div class="form-group">
                            <label for="poster_image">Upload New Poster File</label>
                            <input type="file" name="poster_image" id="poster_image" class="form-control" accept="image/png, image/jpeg, image/jpg, image/webp" style="padding: 0.4rem 1rem;">
                        </div>
                        <div class="form-group">
                            <label for="poster_image_url">Or Web Image URL Override</label>
                            <input type="url" name="poster_image_url" id="poster_image_url" class="form-control" placeholder="https://example.com/banner.jpg" value="<?php echo (strpos($event['poster_image'], 'assets/uploads/') === false) ? htmlspecialchars($event['poster_image']) : ''; ?>">
                        </div>
                    </div>
                </div>

                <div class="form-submit-container" style="border-top: 1px solid var(--border); padding-top: 1.5rem;">
                    <a href="events.php" class="btn btn-secondary"><i class="fa-solid fa-arrow-left"></i> Discard</a>
                    <button type="submit" class="btn btn-primary"><i class="fa-solid fa-floppy-disk"></i> Update Event Details</button>
                </div>

            </form>
        </div>

    </section>

</div>

<?php require_once '../includes/footer.php'; ?>
