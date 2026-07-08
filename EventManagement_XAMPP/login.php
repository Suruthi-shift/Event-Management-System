<?php
// login.php
// Admin Login Page - Smart Event Management System

require_once 'config/database.php';
require_once 'includes/header.php';

// Redirect to dashboard if already logged in
if (isset($_SESSION['admin_logged_in']) && $_SESSION['admin_logged_in'] === true) {
    header("Location: admin/index.php");
    exit;
}

$error_msg = "";

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $email = trim($_POST['email'] ?? '');
    $password = trim($_POST['password'] ?? '');

    if (empty($email) || empty($password)) {
        $error_msg = "Please enter both Email and Password.";
    } else {
        try {
            $pdo = getDatabaseConnection();
            
            // Secure query with PDO prepared statements
            $sql = "SELECT * FROM admin WHERE email = :email LIMIT 1";
            $stmt = $pdo->prepare($sql);
            $stmt->execute(['email' => $email]);
            $admin = $stmt->fetch();

            // Validate using PHP password_verify (secure bcrypt matching)
            if ($admin && password_verify($password, $admin['password'])) {
                // Set Session variables
                $_SESSION['admin_logged_in'] = true;
                $_SESSION['admin_id'] = $admin['id'];
                $_SESSION['admin_email'] = $admin['email'];
                $_SESSION['admin_name'] = $admin['name'];

                // Regenerate session ID to prevent session fixation attacks
                session_regenerate_id(true);

                // Redirect to admin dashboard
                header("Location: admin/index.php");
                exit;
            } else {
                $error_msg = "Invalid email address or password. Please try again.";
            }

        } catch (PDOException $e) {
            $error_msg = "Authentication system error: " . $e->getMessage();
        }
    }
}
?>

<div style="max-width: 450px; margin: 3rem auto;">
    
    <!-- Unauthorized notification check -->
    <?php if (isset($_GET['error']) && $_GET['error'] === 'unauthorized'): ?>
        <div class="alert alert-danger">
            <i class="fa-solid fa-triangle-exclamation"></i>
            Access Denied! You must log in as administrator to access that page.
        </div>
    <?php endif; ?>

    <?php if (!empty($error_msg)): ?>
        <div class="alert alert-danger">
            <i class="fa-solid fa-circle-exclamation"></i>
            <?php echo htmlspecialchars($error_msg); ?>
        </div>
    <?php endif; ?>

    <div class="form-card" style="padding: 2.5rem; border-radius: var(--radius); box-shadow: var(--shadow-md);">
        
        <div style="text-align: center; margin-bottom: 2rem;">
            <div style="width: 56px; height: 56px; border-radius: 10px; background-color: var(--primary-light); color: var(--primary); display: inline-flex; align-items: center; justify-content: center; font-size: 1.5rem; margin-bottom: 1rem;">
                <i class="fa-solid fa-lock"></i>
            </div>
            <h2 style="font-size: 1.75rem; font-weight: 700; margin-bottom: 0.25rem;">Admin Access</h2>
            <p style="color: var(--gray-dark); font-size: 0.85rem;">Sign in to manage active events, print student lists, or control registers.</p>
        </div>

        <form action="login.php" method="POST" id="loginForm">
            <!-- Email -->
            <div class="form-group" style="margin-bottom: 1.25rem;">
                <label for="email">Administrator Email</label>
                <div style="position: relative;">
                    <i class="fa-solid fa-envelope" style="position: absolute; left: 1rem; top: 50%; transform: translateY(-50%); color: #94a3b8;"></i>
                    <input type="email" name="email" id="email" class="form-control" placeholder="admin@smart-events.com" style="padding-left: 2.5rem;" required value="<?php echo isset($_POST['email']) ? htmlspecialchars($_POST['email']) : ''; ?>">
                </div>
            </div>

            <!-- Password -->
            <div class="form-group" style="margin-bottom: 1.5rem;">
                <label for="password">Security Password</label>
                <div style="position: relative;">
                    <i class="fa-solid fa-key" style="position: absolute; left: 1rem; top: 50%; transform: translateY(-50%); color: #94a3b8;"></i>
                    <input type="password" name="password" id="password" class="form-control" placeholder="••••••••" style="padding-left: 2.5rem;" required>
                </div>
            </div>

            <button type="submit" class="btn btn-primary" style="width: 100%; justify-content: center; padding: 0.8rem;">
                <i class="fa-solid fa-right-to-bracket"></i> Sign In to Dashboard
            </button>
        </form>
        
        <div style="text-align: center; margin-top: 1.5rem; font-size: 0.8rem; color: #64748b;">
            <span>Default Test Credentials:<br><strong>admin@smart-events.com</strong> / <strong>Admin123!</strong></span>
        </div>
    </div>
</div>

<?php require_once 'includes/footer.php'; ?>
