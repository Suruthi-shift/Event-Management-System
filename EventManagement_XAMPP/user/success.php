<?php
// user/success.php
// Registration Success & Ticket Display Page - Smart Event Management System

require_once '../config/database.php';
require_once '../includes/header.php';

$participant_id = isset($_GET['participant_id']) ? trim($_GET['participant_id']) : '';

if (empty($participant_id)) {
    header("Location: index.php");
    exit;
}

$pdo = getDatabaseConnection();

// Fetch participant and event details using a JOIN query
$sql = "SELECT p.*, e.name AS event_name, e.event_date, e.start_time, e.venue, e.organizer 
        FROM participants p 
        JOIN events e ON p.registered_event = e.event_id 
        WHERE p.participant_id = :p_id";

$stmt = $pdo->prepare($sql);
$stmt->execute(['p_id' => $participant_id]);
$participant = $stmt->fetch();

if (!$participant) {
    header("Location: index.php");
    exit;
}
?>

<div style="max-width: 600px; margin: 0 auto; padding: 1rem 0; margin-top: 1.5rem;">
    
    <div style="text-align: center; margin-bottom: 2rem;">
        <div style="width: 72px; height: 72px; border-radius: 50%; background-color: var(--success-light); color: var(--success); display: inline-flex; align-items: center; justify-content: center; font-size: 2.5rem; margin-bottom: 1rem; box-shadow: var(--shadow);">
            <i class="fa-solid fa-circle-check"></i>
        </div>
        <h2 style="font-size: 2.25rem; font-weight: 800; margin-bottom: 0.5rem;">Registration Confirmed!</h2>
        <p style="color: var(--gray-dark); font-size: 1rem;">Your registration has been processed successfully. Please save or print your ticket card below.</p>
    </div>

    <!-- TICKET CARD FOR PRINT -->
    <div id="ticket-card" style="background-color: var(--white); border-radius: var(--radius); border: 2px dashed #94a3b8; box-shadow: var(--shadow-md); overflow: hidden; position: relative;">
        <!-- Card Header Banner -->
        <div style="background-color: var(--primary); color: var(--white); padding: 1.5rem; display: flex; justify-content: space-between; align-items: center;">
            <div>
                <span style="font-size: 0.75rem; text-transform: uppercase; font-weight: 700; letter-spacing: 0.05em; background-color: rgba(255,255,255,0.2); padding: 0.2rem 0.6rem; border-radius: 4px;">Official Ticket Pass</span>
                <h3 style="font-size: 1.25rem; font-weight: 700; color: var(--white); margin-top: 0.5rem;"><?php echo htmlspecialchars($participant['event_name']); ?></h3>
            </div>
            <div style="text-align: right;">
                <span style="font-size: 0.8rem; font-weight: 500; opacity: 0.9;">PASS ID</span>
                <h4 style="font-size: 1.25rem; font-weight: 800; font-family: monospace;"><?php echo htmlspecialchars($participant['participant_id']); ?></h4>
            </div>
        </div>

        <!-- Ticket Body Details -->
        <div style="padding: 2rem; display: grid; grid-template-columns: 1.5fr 1fr; gap: 2rem;">
            <div>
                <h4 style="font-size: 0.75rem; text-transform: uppercase; color: #64748b; font-weight: 700; margin-bottom: 0.25rem;">Participant Name</h4>
                <p style="font-size: 1.15rem; font-weight: 700; color: var(--dark); margin-bottom: 1.25rem;"><?php echo htmlspecialchars($participant['name']); ?></p> geography

                <h4 style="font-size: 0.75rem; text-transform: uppercase; color: #64748b; font-weight: 700; margin-bottom: 0.25rem;">Email Address</h4>
                <p style="font-size: 0.95rem; font-weight: 500; color: var(--dark); margin-bottom: 1.25rem;"><?php echo htmlspecialchars($participant['email']); ?></p>

                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                    <div>
                        <h4 style="font-size: 0.75rem; text-transform: uppercase; color: #64748b; font-weight: 700; margin-bottom: 0.25rem;">College</h4>
                        <p style="font-size: 0.9rem; font-weight: 600; color: var(--dark);"><?php echo htmlspecialchars($participant['college']); ?></p>
                    </div>
                    <div>
                        <h4 style="font-size: 0.75rem; text-transform: uppercase; color: #64748b; font-weight: 700; margin-bottom: 0.25rem;">Department / Year</h4>
                        <p style="font-size: 0.9rem; font-weight: 600; color: var(--dark);"><?php echo htmlspecialchars($participant['department']); ?><br><small><?php echo htmlspecialchars($participant['year']); ?></small></p>
                    </div>
                </div>
            </div>

            <!-- Event Scheduling details -->
            <div style="background-color: var(--gray-light); padding: 1.25rem; border-radius: 8px; border: 1px solid var(--border); display: flex; flex-direction: column; justify-content: space-between;">
                <div>
                    <h4 style="font-size: 0.75rem; text-transform: uppercase; color: #64748b; font-weight: 700; margin-bottom: 0.25rem;">Event Date</h4>
                    <p style="font-size: 0.95rem; font-weight: 700; color: var(--dark); margin-bottom: 1rem;"><i class="fa-solid fa-calendar text-blue"></i> <?php echo date('M d, Y', strtotime($participant['event_date'])); ?></p>

                    <h4 style="font-size: 0.75rem; text-transform: uppercase; color: #64748b; font-weight: 700; margin-bottom: 0.25rem;">Timings</h4>
                    <p style="font-size: 0.9rem; font-weight: 600; color: var(--dark); margin-bottom: 1rem;"><i class="fa-solid fa-clock text-blue"></i> <?php echo date('h:i A', strtotime($participant['start_time'])); ?></p>

                    <h4 style="font-size: 0.75rem; text-transform: uppercase; color: #64748b; font-weight: 700; margin-bottom: 0.25rem;">Venue</h4>
                    <p style="font-size: 0.9rem; font-weight: 600; color: var(--dark); margin-bottom: 1rem;"><i class="fa-solid fa-location-dot text-blue"></i> <?php echo htmlspecialchars($participant['venue']); ?></p>
                </div>

                <div style="border-top: 1px solid var(--border); padding-top: 0.75rem; font-size: 0.75rem; color: #64748b;">
                    <span>Organizer:<br><strong><?php echo htmlspecialchars($participant['organizer']); ?></strong></span>
                </div>
            </div>
        </div>

        <!-- Ticket Card Footer Bar -->
        <div style="background-color: #f8fafc; border-top: 1px solid var(--border); padding: 1rem; display: flex; justify-content: space-between; align-items: center;">
            <div style="font-size: 0.75rem; color: #64748b;">
                <span>Registered On: <?php echo date('M d, Y h:i A', strtotime($participant['registration_date'])); ?></span>
            </div>
            <div style="display: flex; align-items: center; gap: 0.25rem; font-family: monospace; font-size: 0.8rem; font-weight: bold; color: var(--gray-dark);">
                <i class="fa-solid fa-barcode" style="font-size: 1.5rem; letter-spacing: 2px;"></i>
                <span>SE-<?php echo str_replace('PR-', '', $participant['participant_id']); ?></span>
            </div>
        </div>
    </div>

    <!-- Actions block -->
    <div style="display: flex; justify-content: center; gap: 1rem; margin-top: 2rem;">
        <a href="index.php" class="btn btn-secondary"><i class="fa-solid fa-arrow-left"></i> Back to Home</a>
        <button onclick="window.print()" class="btn btn-primary"><i class="fa-solid fa-print"></i> Print Ticket Pass</button>
    </div>
</div>

<!-- Print Styles -->
<style>
@media print {
    body * {
        visibility: hidden;
    }
    #ticket-card, #ticket-card * {
        visibility: visible;
    }
    #ticket-card {
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;
        border: none;
        box-shadow: none;
    }
}
</style>

<?php require_once '../includes/footer.php'; ?>
