<?php
// admin/add_event.php
// Create Event Panel with File Uploads - Smart Event Management System

require_once '../config/database.php';
require_once '../includes/header.php';

// Protect page
checkAdminAuth();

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

    // Logical date validation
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

    // FILE UPLOAD SYSTEM
    $poster_url = ""; // Default empty
    
    if (isset($_FILES['poster_image']) && $_FILES['poster_image']['error'] === UPLOAD_ERR_OK) {
        $fileTmpPath = $_FILES['poster_image']['tmp_name'];
        $fileName = $_FILES['poster_image']['name'];
        $fileSize = $_FILES['poster_image']['size'];
        $fileType = $_FILES['poster_image']['type'];
        
        $fileNameCmps = explode(".", $fileName);
        $fileExtension = strtolower(end($fileNameCmps));

        // Allowed Extensions
        $allowedExtensions = ['jpg', 'jpeg', 'png', 'webp'];

        if (in_array($fileExtension, $allowedExtensions)) {
            // Validate image size (e.g., max 5MB)
            if ($fileSize < 5000000) {
                // Ensure uploads directory exists
                $uploadFileDir = '../assets/uploads/';
                if (!is_dir($uploadFileDir)) {
                    mkdir($uploadFileDir, 0755, true);
                }

                // Generate a secure, unique filename to prevent filename collisions
                $newFileName = 'poster_' . time() . '_' . md5(rand()) . '.' . $fileExtension;
                $dest_path = $uploadFileDir . $newFileName;

                if (move_uploaded_file($fileTmpPath, $dest_path)) {
                    // Save path relative to XAMPP root
                    $poster_url = 'assets/uploads/' . $newFileName;
                } else {
                    $errors[] = "Error moving uploaded file. Check server write permissions.";
                }
            } else {
                $errors[] = "File size too large. Maximum allowed size is 5MB.";
            }
        } else {
            $errors[] = "Invalid image format. Allowed: " . implode(', ', $allowedExtensions);
        }
    } elseif (isset($_POST['poster_image_url']) && !empty($_POST['poster_image_url'])) {
        // Fallback or secondary direct URL input (useful for rapid populating)
        $poster_url = filter_var($_POST['poster_image_url'], FILTER_SANITIZE_URL);
    }

    // Insert database record via PDO
    if (empty($errors)) {
        try {
            $pdo = getDatabaseConnection();
            
            // Generate standard event id sequence (EV-001, etc.)
            $c_stmt = $pdo->query("SELECT COUNT(*) FROM events");
            $total_events = $c_stmt->fetchColumn();
            $new_event_id = "EV-" . String_Padding_Polyfill($total_events + 1, 3);

            $insert_sql = "INSERT INTO events (event_id, name, category, description, venue, organizer, event_date, start_time, end_time, max_participants, registration_deadline, status, poster_image) 
                           VALUES (:ev_id, :name, :category, :description, :venue, :organizer, :event_date, :start_time, :end_time, :max, :deadline, :status, :poster)";
            
            $stmt = $pdo->prepare($insert_sql);
            $stmt->execute([
                'ev_id' => $new_event_id,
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
                'poster' => $poster_url
            ]);

            // Redirect back to manage events grid with success alert
            header("Location: events.php?success=created");
            exit;

        } catch (PDOException $e) {
            $errors[] = "Database storage failed: " . $e->getMessage();
        }
    }
}

// Helpers
function fs_exists_or_create($p) { return is_dir($p); }
function String_Padding_Polyfill($n, $len) { return str_pad($n, $len, "0", STR_PAD_LEFT); }
?>

<div class="admin-container">
    
    <!-- SIDEBAR -->
    <?php include_once '../includes/sidebar.php'; ?>

    <!-- WORKSPACE PANEL -->
    <section class="admin-workspace">
        
        <div class="section-header" style="margin-bottom: 1.5rem;">
            <h2 class="section-title">Create New Event</h2>
            <a href="events.php" class="btn btn-secondary"><i class="fa-solid fa-arrow-left"></i> Cancel</a>
        </div>

        <?php if (!empty($errors)): ?>
            <div class="alert alert-danger" style="display: block;">
                <p style="font-weight: 700; margin-bottom: 0.5rem;"><i class="fa-solid fa-triangle-exclamation"></i> Correct the following form errors:</p>
                <ul style="margin-left: 1.5rem; font-size: 0.9rem;">
                    <?php foreach ($errors as $err): ?>
                        <li><?php echo htmlspecialchars($err); ?></li>
                    <?php endforeach; ?>
                </ul>
            </div>
        <?php endif; ?>

        <div style="background-color: var(--white); border: 1px solid var(--border); border-radius: var(--radius); padding: 2rem; box-shadow: var(--shadow);">
            <form action="add_event.php" method="POST" enctype="multipart/form-data" id="eventForm">
                
                <div class="form-grid-2">
                    <div class="form-group">
                        <label for="name">Event Name <span style="color: var(--error);">*</span></label>
                        <input type="text" name="name" id="name" class="form-control" placeholder="Annual Hackathon" required value="<?php echo isset($_POST['name']) ? htmlspecialchars($_POST['name']) : ''; ?>">
                    </div>

                    <div class="form-group">
                        <label for="category">Event Category <span style="color: var(--error);">*</span></label>
                        <select name="category" id="category" class="form-control" required>
                            <option value="">-- Select Category --</option>
                            <option value="Technical" <?php echo (isset($_POST['category']) && $_POST['category'] === 'Technical') ? 'selected' : ''; ?>>Technical</option>
                            <option value="Cultural" <?php echo (isset($_POST['category']) && $_POST['category'] === 'Cultural') ? 'selected' : ''; ?>>Cultural</option>
                            <option value="Sports" <?php echo (isset($_POST['category']) && $_POST['category'] === 'Sports') ? 'selected' : ''; ?>>Sports</option>
                            <option value="Workshop" <?php echo (isset($_POST['category']) && $_POST['category'] === 'Workshop') ? 'selected' : ''; ?>>Workshop</option>
                            <option value="Seminar" <?php echo (isset($_POST['category']) && $_POST['category'] === 'Seminar') ? 'selected' : ''; ?>>Seminar</option>
                        </select>
                    </div>
                </div>

                <div class="form-group" style="margin-bottom: 1.25rem;">
                    <label for="description">Event Description <span style="color: var(--error);">*</span></label>
                    <textarea name="description" id="description" class="form-control" rows="4" placeholder="Detailed syllabus, rules, criteria, and timelines..." required><?php echo isset($_POST['description']) ? htmlspecialchars($_POST['description']) : ''; ?></textarea>
                </div>

                <div class="form-grid-2">
                    <div class="form-group">
                        <label for="venue">Event Venue Location <span style="color: var(--error);">*</span></label>
                        <input type="text" name="venue" id="venue" class="form-control" placeholder="Block B Auditorium" required value="<?php echo isset($_POST['venue']) ? htmlspecialchars($_POST['venue']) : ''; ?>">
                    </div>

                    <div class="form-group">
                        <label for="organizer">Organizer Committee / Dept <span style="color: var(--error);">*</span></label>
                        <input type="text" name="organizer" id="organizer" class="form-control" placeholder="Computer Science Club" required value="<?php echo isset($_POST['organizer']) ? htmlspecialchars($_POST['organizer']) : ''; ?>">
                    </div>
                </div>

                <div class="form-grid-2">
                    <div class="form-group">
                        <label for="event_date">Event Date <span style="color: var(--error);">*</span></label>
                        <input type="date" name="event_date" id="event_date" class="form-control" required value="<?php echo isset($_POST['event_date']) ? htmlspecialchars($_POST['event_date']) : ''; ?>">
                    </div>

                    <div class="form-group">
                        <label for="registration_deadline">Registration Deadline <span style="color: var(--error);">*</span></label>
                        <input type="date" name="registration_deadline" id="registration_deadline" class="form-control" required value="<?php echo isset($_POST['registration_deadline']) ? htmlspecialchars($_POST['registration_deadline']) : ''; ?>">
                    </div>
                </div>

                <div class="form-grid-2">
                    <div class="form-group">
                        <label for="start_time">Start Time <span style="color: var(--error);">*</span></label>
                        <input type="time" name="start_time" id="start_time" class="form-control" required value="<?php echo isset($_POST['start_time']) ? htmlspecialchars($_POST['start_time']) : ''; ?>">
                    </div>

                    <div class="form-group">
                        <label for="end_time">End Time <span style="color: var(--error);">*</span></label>
                        <input type="time" name="end_time" id="end_time" class="form-control" required value="<?php echo isset($_POST['end_time']) ? htmlspecialchars($_POST['end_time']) : ''; ?>">
                    </div>
                </div>

                <div class="form-grid-2">
                    <div class="form-group">
                        <label for="max_participants">Maximum Limit of Participants <span style="color: var(--error);">*</span></label>
                        <input type="number" name="max_participants" id="max_participants" class="form-control" min="1" placeholder="100" required value="<?php echo isset($_POST['max_participants']) ? htmlspecialchars($_POST['max_participants']) : '100'; ?>">
                    </div>

                    <div class="form-group">
                        <label for="status">Event Status</label>
                        <select name="status" id="status" class="form-control">
                            <option value="Active" <?php echo (isset($_POST['status']) && $_POST['status'] === 'Active') ? 'selected' : ''; ?>>Active</option>
                            <option value="Completed" <?php echo (isset($_POST['status']) && $_POST['status'] === 'Completed') ? 'selected' : ''; ?>>Completed</option>
                            <option value="Cancelled" <?php echo (isset($_POST['status']) && $_POST['status'] === 'Cancelled') ? 'selected' : ''; ?>>Cancelled</option>
                        </select>
                    </div>
                </div>

                <!-- Poster upload section -->
                <div style="background-color: var(--gray-light); border: 1px dashed var(--border); padding: 1.5rem; border-radius: 8px; margin-top: 1.5rem; margin-bottom: 1.5rem;">
                    <h4 style="font-size: 0.95rem; font-weight: 700; margin-bottom: 0.5rem;"><i class="fa-solid fa-image text-blue"></i> Event Poster Banner</h4>
                    <p style="font-size: 0.8rem; color: #64748b; margin-bottom: 1rem;">Select a custom banner image or provide a web poster URL. Supported formats: JPG, JPEG, PNG, WEBP.</p>
                    
                    <div class="form-grid-2">
                        <div class="form-group">
                            <label for="poster_image">Upload Local Image</label>
                            <input type="file" name="poster_image" id="poster_image" class="form-control" accept="image/png, image/jpeg, image/jpg, image/webp" style="padding: 0.4rem 1rem;">
                        </div>
                        <div class="form-group">
                            <label for="poster_image_url">Or Web Image URL</label>
                            <input type="url" name="poster_image_url" id="poster_image_url" class="form-control" placeholder="https://example.com/banner.jpg" value="<?php echo isset($_POST['poster_image_url']) ? htmlspecialchars($_POST['poster_image_url']) : ''; ?>">
                        </div>
                    </div>
                </div>

                <div class="form-submit-container" style="border-top: 1px solid var(--border); padding-top: 1.5rem;">
                    <button type="reset" class="btn btn-secondary"><i class="fa-solid fa-rotate-left"></i> Reset Form</button>
                    <button type="submit" class="btn btn-primary"><i class="fa-solid fa-circle-check"></i> Save Event</button>
                </div>

            </form>
        </div>

    </section>

</div>

<?php require_once '../includes/footer.php'; ?>
