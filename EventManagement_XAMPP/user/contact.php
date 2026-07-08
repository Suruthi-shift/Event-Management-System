<?php
// user/contact.php
// Contact Page for Participants - Smart Event Management System

require_once '../includes/header.php';

$message_sent = false;
$error = "";

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $name = trim($_POST['name'] ?? '');
    $email = trim($_POST['email'] ?? '');
    $subject = trim($_POST['subject'] ?? '');
    $message = trim($_POST['message'] ?? '');

    if (empty($name) || empty($email) || empty($subject) || empty($message)) {
        $error = "All fields are required.";
    } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $error = "Please enter a valid email address.";
    } else {
        // Success placeholder (We simulate a pristine server-side receipt)
        $message_sent = true;
    }
}
?>

<section class="static-page-card" style="margin-top: 1.5rem;">
    <h1 class="static-page-title">Contact <span class="text-blue">Our Support</span></h1>
    <p style="text-align: center; color: var(--gray-dark); max-width: 600px; margin: 0 auto 3rem auto; font-size: 1.1rem;">
        Have queries regarding registrations, coordinating custom events, or reporting tech issues? Send us a message and we'll reply within 24 hours.
    </p>

    <?php if ($message_sent): ?>
        <div class="alert alert-success">
            <i class="fa-solid fa-circle-check"></i>
            Thank you, <?php echo htmlspecialchars($name); ?>! Your message has been received. Our Event Team will contact you shortly.
        </div>
    <?php endif; ?>

    <?php if (!empty($error)): ?>
        <div class="alert alert-danger">
            <i class="fa-solid fa-triangle-exclamation"></i>
            <?php echo htmlspecialchars($error); ?>
        </div>
    <?php endif; ?>

    <div style="display: grid; grid-template-columns: 1.2fr 1fr; gap: 4rem;">
        <!-- Contact Form -->
        <div style="background-color: var(--gray-light); padding: 2rem; border-radius: var(--radius); border: 1px solid var(--border);">
            <h3 style="margin-bottom: 1.5rem; font-size: 1.35rem;"><i class="fa-solid fa-paper-plane text-blue"></i> Send an Inquiry</h3>
            
            <form action="contact.php" method="POST">
                <div class="form-group" style="margin-bottom: 1.25rem;">
                    <label for="name">Full Name</label>
                    <input type="text" name="name" id="name" class="form-control" placeholder="John Doe" required value="<?php echo isset($_POST['name']) ? htmlspecialchars($_POST['name']) : ''; ?>">
                </div>

                <div class="form-group" style="margin-bottom: 1.25rem;">
                    <label for="email">Email Address</label>
                    <input type="email" name="email" id="email" class="form-control" placeholder="john@example.com" required value="<?php echo isset($_POST['email']) ? htmlspecialchars($_POST['email']) : ''; ?>">
                </div>

                <div class="form-group" style="margin-bottom: 1.25rem;">
                    <label for="subject">Subject</label>
                    <input type="text" name="subject" id="subject" class="form-control" placeholder="Registration inquiry, Tech support..." required value="<?php echo isset($_POST['subject']) ? htmlspecialchars($_POST['subject']) : ''; ?>">
                </div>

                <div class="form-group" style="margin-bottom: 1.5rem;">
                    <label for="message">Your Message</label>
                    <textarea name="message" id="message" class="form-control" rows="5" placeholder="Write details here..." required><?php echo isset($_POST['message']) ? htmlspecialchars($_POST['message']) : ''; ?></textarea>
                </div>

                <button type="submit" class="btn btn-primary" style="width: 100%; justify-content: center;">
                    <i class="fa-solid fa-paper-plane"></i> Submit Inquiry
                </button>
            </form>
        </div>

        <!-- Contact Info & Coords -->
        <div>
            <h3 style="margin-bottom: 1.5rem; font-size: 1.35rem;"><i class="fa-solid fa-building text-blue"></i> Event Management Office</h3>
            <p style="color: var(--gray-dark); margin-bottom: 2rem; font-size: 0.95rem; line-height: 1.7;">
                Our central administrative office manages approvals for all student committees, external sponsorships, and scheduling.
            </p>

            <div style="display: flex; flex-direction: column; gap: 1.5rem;">
                <div style="display: flex; gap: 1rem; align-items: flex-start;">
                    <div style="width: 40px; height: 40px; border-radius: 50%; background-color: var(--primary-light); color: var(--primary); display: flex; align-items: center; justify-content: center; font-size: 1.1rem; flex-shrink: 0;">
                        <i class="fa-solid fa-location-dot"></i>
                    </div>
                    <div>
                        <h4 style="font-size: 1rem; margin-bottom: 0.25rem;">Office Location</h4>
                        <p style="font-size: 0.9rem; color: var(--gray-dark);">Central Wing, Block A, 1st Floor, University Main Campus</p>
                    </div>
                </div>

                <div style="display: flex; gap: 1rem; align-items: flex-start;">
                    <div style="width: 40px; height: 40px; border-radius: 50%; background-color: var(--primary-light); color: var(--primary); display: flex; align-items: center; justify-content: center; font-size: 1.1rem; flex-shrink: 0;">
                        <i class="fa-solid fa-envelope"></i>
                    </div>
                    <div>
                        <h4 style="font-size: 1rem; margin-bottom: 0.25rem;">Email Support</h4>
                        <p style="font-size: 0.9rem; color: var(--gray-dark);">support@smartevents.edu<br>coordination@smartevents.edu</p>
                    </div>
                </div>

                <div style="display: flex; gap: 1rem; align-items: flex-start;">
                    <div style="width: 40px; height: 40px; border-radius: 50%; background-color: var(--primary-light); color: var(--primary); display: flex; align-items: center; justify-content: center; font-size: 1.1rem; flex-shrink: 0;">
                        <i class="fa-solid fa-phone"></i>
                    </div>
                    <div>
                        <h4 style="font-size: 1rem; margin-bottom: 0.25rem;">Phone Desk</h4>
                        <p style="font-size: 0.9rem; color: var(--gray-dark);">+1 (555) 019-2834 (9 AM - 5 PM EST)<br>+1 (555) 019-5882 (Emergency Helpline)</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

<?php require_once '../includes/footer.php'; ?>
