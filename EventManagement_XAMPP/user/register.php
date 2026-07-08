<?php
// user/register.php
// Registration Page for Participants - Smart Event Management System

require_once '../config/database.php';
require_once '../includes/header.php';

$pdo = getDatabaseConnection();

// Fetch active events for the select dropdown
$events_stmt = $pdo->query("SELECT event_id, name, registration_deadline, max_participants, status FROM events WHERE status = 'Active'");
$active_events = $events_stmt->fetchAll();

$selected_event_id = isset($_GET['event_id']) ? trim($_GET['event_id']) : '';

$errors = [];
$success_msg = "";

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    // Collect and sanitize inputs
    $name = trim($_POST['name'] ?? '');
    $email = trim($_POST['email'] ?? '');
    $phone = trim($_POST['phone'] ?? '');
    $college = trim($_POST['college'] ?? '');
    $department = trim($_POST['department'] ?? '');
    $year = trim($_POST['year'] ?? '');
    $gender = trim($_POST['gender'] ?? '');
    $registered_event = trim($_POST['registered_event'] ?? '');

    // Server-side validations
    if (empty($name)) $errors[] = "Full Name is required.";
    if (empty($email)) {
        $errors[] = "Email address is required.";
    } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $errors[] = "Please enter a valid email format.";
    }

    if (empty($phone)) {
        $errors[] = "Phone number is required.";
    } elseif (!preg_match("/^[0-9]{10,15}$/", preg_replace('/\D/', '', $phone))) {
        // clean non-digits and count
        $errors[] = "Please enter a valid phone number with 10 to 15 digits.";
    }

    if (empty($college)) $errors[] = "College name is required.";
    if (empty($department)) $errors[] = "Department is required.";
    if (empty($year)) $errors[] = "Academic Year is required.";
    if (empty($gender)) $errors[] = "Gender is required.";
    if (empty($registered_event)) $errors[] = "Please select an event to register.";

    // If initial validations pass, proceed to DB state checks
    if (empty($errors)) {
        // Fetch selected event details for deadline and max participant checking
        $ev_stmt = $pdo->prepare("SELECT * FROM events WHERE event_id = :ev_id");
        $ev_stmt->execute(['ev_id' => $registered_event]);
        $target_event = $ev_stmt->fetch();

        if (!$target_event) {
            $errors[] = "The selected event does not exist.";
        } else {
            // Check deadline
            $today = date('Y-m-d');
            if ($today > $target_event['registration_deadline']) {
                $errors[] = "Registration failed! The deadline (" . date('M d, Y', strtotime($target_event['registration_deadline'])) . ") for this event has passed.";
            }

            // Check Duplicate Email Registration for the same event
            $dup_stmt = $pdo->prepare("SELECT COUNT(*) FROM participants WHERE email = :email AND registered_event = :ev_id");
            $dup_stmt->execute(['email' => $email, 'ev_id' => $registered_event]);
            $is_duplicate = $dup_stmt->fetchColumn() > 0;

            if ($is_duplicate) {
                $errors[] = "You are already registered for this event with the email: " . htmlspecialchars($email);
            }

            // Check capacity limit
            $cap_stmt = $pdo->prepare("SELECT COUNT(*) FROM participants WHERE registered_event = :ev_id");
            $cap_stmt->execute(['ev_id' => $registered_event]);
            $current_registrants = $cap_stmt->fetchColumn();

            if ($current_registrants >= $target_event['max_participants']) {
                $errors[] = "Registration full! The maximum capacity (" . $target_event['max_participants'] . ") has been reached for this event.";
            }
        }
    }

    // Insert participant if all checks pass
    if (empty($errors)) {
        try {
            // Generate standard unique participant ID
            $count_stmt = $pdo->query("SELECT COUNT(*) FROM participants");
            $total_parts = $count_stmt->fetchColumn();
            $new_participant_id = "PR-" . (1000 + $total_parts + 1);

            $insert_sql = "INSERT INTO participants (participant_id, name, email, phone, college, department, year, gender, registered_event) 
                           VALUES (:p_id, :name, :email, :phone, :college, :dept, :year, :gender, :registered_event)";
            
            $insert_stmt = $pdo->prepare($insert_sql);
            $insert_stmt->execute([
                'p_id' => $new_participant_id,
                'name' => $name,
                'email' => $email,
                'phone' => $phone,
                'college' => $college,
                'dept' => $department,
                'year' => $year,
                'gender' => $gender,
                'registered_event' => $registered_event
            ]);

            // Redirect to registration success page
            header("Location: success.php?participant_id=" . $new_participant_id);
            exit;

        } catch (PDOException $e) {
            $errors[] = "System Error during saving: " . $e->getMessage();
        }
    }
}
?>

<div class="form-card" style="margin-top: 1.5rem;">
    <div style="text-align: center; margin-bottom: 2rem;">
        <h2 style="font-size: 2rem; margin-bottom: 0.5rem;"><i class="fa-solid fa-file-signature text-blue"></i> Event Registration</h2>
        <p style="color: var(--gray-dark); font-size: 0.95rem;">Join us and lock your slot! Complete the form below. Fields are validated in real-time.</p>
    </div>

    <?php if (!empty($errors)): ?>
        <div class="alert alert-danger" style="display: block;">
            <p style="font-weight: 700; margin-bottom: 0.5rem;"><i class="fa-solid fa-circle-exclamation"></i> Form errors found:</p>
            <ul style="margin-left: 1.5rem; font-size: 0.9rem;">
                <?php foreach ($errors as $err): ?>
                    <li><?php echo htmlspecialchars($err); ?></li>
                <?php endforeach; ?>
            </ul>
        </div>
    <?php endif; ?>

    <form action="register.php" method="POST" id="registerForm">
        
        <!-- Registered Event Select -->
        <div class="form-group" style="margin-bottom: 1.25rem;">
            <label for="registered_event">Choose Event <span style="color: var(--error);">*</span></label>
            <select name="registered_event" id="registered_event" class="form-control" required>
                <option value="">-- Select Event --</option>
                <?php foreach ($active_events as $event): ?>
                    <option value="<?php echo $event['event_id']; ?>" <?php echo ($selected_event_id === $event['event_id'] || (isset($_POST['registered_event']) && $_POST['registered_event'] === $event['event_id'])) ? 'selected' : ''; ?>>
                        <?php echo htmlspecialchars($event['name']); ?> (Deadline: <?php echo date('M d, Y', strtotime($event['registration_deadline'])); ?>)
                    </option>
                <?php endforeach; ?>
            </select>
        </div>

        <div class="form-grid-2">
            <!-- Name -->
            <div class="form-group">
                <label for="name">Full Name <span style="color: var(--error);">*</span></label>
                <input type="text" name="name" id="name" class="form-control" placeholder="John Doe" required value="<?php echo isset($_POST['name']) ? htmlspecialchars($_POST['name']) : ''; ?>">
            </div>

            <!-- Email -->
            <div class="form-group">
                <label for="email">Email Address <span style="color: var(--error);">*</span></label>
                <input type="email" name="email" id="email" class="form-control" placeholder="john.doe@example.com" required value="<?php echo isset($_POST['email']) ? htmlspecialchars($_POST['email']) : ''; ?>">
            </div>
        </div>

        <div class="form-grid-2">
            <!-- Phone -->
            <div class="form-group">
                <label for="phone">Phone / Mobile <span style="color: var(--error);">*</span></label>
                <input type="tel" name="phone" id="phone" class="form-control" placeholder="9876543210" required value="<?php echo isset($_POST['phone']) ? htmlspecialchars($_POST['phone']) : ''; ?>">
            </div>

            <!-- College -->
            <div class="form-group">
                <label for="college">College / Institution <span style="color: var(--error);">*</span></label>
                <input type="text" name="college" id="college" class="form-control" placeholder="National College of Tech" required value="<?php echo isset($_POST['college']) ? htmlspecialchars($_POST['college']) : ''; ?>">
            </div>
        </div>

        <div class="form-grid-2">
            <!-- Department -->
            <div class="form-group">
                <label for="department">Department <span style="color: var(--error);">*</span></label>
                <input type="text" name="department" id="department" class="form-control" placeholder="Information Technology" required value="<?php echo isset($_POST['department']) ? htmlspecialchars($_POST['department']) : ''; ?>">
            </div>

            <!-- Year -->
            <div class="form-group">
                <label for="year">Year of Study <span style="color: var(--error);">*</span></label>
                <select name="year" id="year" class="form-control" required>
                    <option value="">-- Choose Year --</option>
                    <option value="1st Year" <?php echo (isset($_POST['year']) && $_POST['year'] === '1st Year') ? 'selected' : ''; ?>>1st Year</option>
                    <option value="2nd Year" <?php echo (isset($_POST['year']) && $_POST['year'] === '2nd Year') ? 'selected' : ''; ?>>2nd Year</option>
                    <option value="3rd Year" <?php echo (isset($_POST['year']) && $_POST['year'] === '3rd Year') ? 'selected' : ''; ?>>3rd Year</option>
                    <option value="4th Year" <?php echo (isset($_POST['year']) && $_POST['year'] === '4th Year') ? 'selected' : ''; ?>>4th Year</option>
                </select>
            </div>
        </div>

        <div class="form-group" style="margin-bottom: 1.5rem;">
            <label for="gender">Gender <span style="color: var(--error);">*</span></label>
            <select name="gender" id="gender" class="form-control" required>
                <option value="">-- Select Gender --</option>
                <option value="Male" <?php echo (isset($_POST['gender']) && $_POST['gender'] === 'Male') ? 'selected' : ''; ?>>Male</option>
                <option value="Female" <?php echo (isset($_POST['gender']) && $_POST['gender'] === 'Female') ? 'selected' : ''; ?>>Female</option>
                <option value="Other" <?php echo (isset($_POST['gender']) && $_POST['gender'] === 'Other') ? 'selected' : ''; ?>>Other</option>
            </select>
        </div>

        <div class="form-submit-container">
            <a href="index.php" class="btn btn-secondary"><i class="fa-solid fa-arrow-left"></i> Cancel</a>
            <button type="submit" class="btn btn-primary"><i class="fa-solid fa-check"></i> Submit Registration</button>
        </div>
    </form>
</div>

<?php require_once '../includes/footer.php'; ?>
