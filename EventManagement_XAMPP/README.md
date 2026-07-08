# Smart Event Management System - XAMPP Production Package

Welcome to the **Smart Event Management System** PHP & MySQL production codebase. This package is structured specifically for XAMPP deployment, making it easy to run, understand, and learn.

---

## 📂 Folder Structure

```text
EventManagement/               <-- Copy this entire folder to xampp/htdocs/
├── assets/
│   ├── css/
│   │   └── style.css          <-- Modern Blue & White theme layout stylesheet
│   └── js/
│       └── validation.js      <-- JavaScript validation (emails, phone, dates)
├── uploads/                   <-- Local folder where event posters are uploaded
├── config/
│   └── database.php           <-- PDO database connection wrapper
├── database/
│   └── schema.sql             <-- Complete database schema & seeding file
├── includes/
│   ├── header.php             <-- Global responsive header, navbar & session auth
│   └── footer.php             <-- Global responsive footer & layout closing
├── admin/                     <-- Secure Admin Space
│   ├── dashboard.php          <-- Statistics panel (Total, Upcoming, Completed counts)
│   ├── manage-events.php      <-- Events grid/list with filters, sorting & pagination
│   ├── add-event.php          <-- Create Event with poster file upload & validations
│   ├── edit-event.php         <-- Update Event details with file upload overrides
│   ├── delete-event.php       <-- Event delete processor with cascade participant removal
│   └── participants.php       <-- Participant roster table with filters & print exports
├── index.php                  <-- Home / Event exploration portal for participants
├── about.php                  <-- Static mission & platform about page
├── contact.php                <-- Support contact with inquiry submission validation
├── login.php                  <-- Secure session-based Admin Login (BCrypt matching)
├── logout.php                 <-- Session termination and safe logout controller
├── register.php               <-- Participant event registration (Duplicate registration checks)
└── success.php                <-- Registration success ticket pass with print layouts
```

---

## 🚀 Installation & Setup on XAMPP

Follow these step-by-step instructions to import and launch the application:

### Step 1: Copy Project Folder
1. Download or copy the entire `EventManagement` folder.
2. Locate your XAMPP installation directory (usually `C:\xampp` on Windows or `/Applications/XAMPP` on macOS).
3. Open the `htdocs` directory.
4. Paste the `EventManagement` folder there (so the path looks like `C:\xampp\htdocs\EventManagement`).

### Step 2: Start Apache & MySQL in XAMPP
1. Open the **XAMPP Control Panel**.
2. Click the **Start** button next to **Apache**.
3. Click the **Start** button next to **MySQL**.
4. Ensure both services turn green (no port conflicts).

### Step 3: Create Database & Import SQL
1. Open your web browser and navigate to [http://localhost/phpmyadmin](http://localhost/phpmyadmin).
2. Click on the **Databases** tab in the top navigation bar.
3. In the "Create database" field, type: `smart_event_db` and select `utf8mb4_unicode_ci` as collation, then click **Create**.
4. Select the newly created `smart_event_db` from the left sidebar.
5. Click on the **Import** tab in the top menu.
6. Click **Choose File** and select the SQL schema file located at:
   `htdocs/EventManagement/database/schema.sql`
7. Scroll down to the bottom and click the **Import / Go** button.
8. Verify that all tables (`admin`, `events`, `participants`) have been successfully imported and populated with sample records.

### Step 4: Run the Application
1. In your browser, open a new tab and go to:
   [http://localhost/EventManagement/index.php](http://localhost/EventManagement/index.php)
2. You will see the beautiful **Smart Event Management System** Landing Portal!

---

## 🔐 Administrative Test Credentials

To access the administrative dashboard, click on **Admin Login** in the navbar:
* **Administrator Email**: `admin@smart-events.com`
* **Security Password**: `Admin123!`

---

## 🧪 Comprehensive Testing Steps

Follow these steps to audit and test the full feature suite:

### 1. Participant Workflow
1. **Explore Events**: Browse active cards on the Home screen. Try searching for `"Hackathon"` or filtering by `"Technical"` category or date.
2. **Registration Form**: Click **Register Now** on an active event.
   * *Test Javascript validation*: Try submitting empty fields to verify error warnings.
   * *Test email validation*: Try entering a malformed email (e.g. `test@domain`) and witness real-time correction cues.
   * *Test phone validation*: Try entering letters or less than 10 digits to see validation block.
3. **Registration Execution**: Enter realistic information and click submit. You will immediately redirect to `success.php`.
4. **Ticket Pass Card**: Review your printable ticket pass card with a unique QR/Barcode representation. Click **Print Ticket Pass** to verify print CSS scaling.
5. **Duplicate Prevention**: Try registering for that *same* event using the *same* email. The system's backend PHP check will intercept the request and show a protective duplicate error message!

### 2. Admin Workflow
1. **Secure Login**: Go to `/login.php` and log in with default credentials.
2. **Dashboard Review**: Review counts (Total, Upcoming, Completed, Registrations) and inspect the recent tables.
3. **Event Creation**: Navigate to **Create New Event** (`/admin/add-event.php`).
   * Attempt to set a registration deadline *after* the event date. The PHP validation will intercept and explain the issue.
   * Select a poster image file and save. Verify the poster appears beautifully.
4. **Update Event**: Go to **Manage Events** (`/admin/manage-events.php`) and click the edit pen icon next to any event. Change the venue or upload a different poster. Check the instant update in the tables.
5. **Roster Review & Print**: Go to **View Registrations** (`/admin/participants.php`). Filter the list by event. Click **Export Roster List** to print a beautifully formatted student list with print-specific column constraints.
6. **Deletion & Cascades**: Delete an event and verify that all registered participant slots are cleaned up in the roster table, ensuring data integrity.

---

## 🔮 Future Enhancements
1. **Email Ticket PDF**: Auto-generate PDF tickets and email them using PHP Mailer.
2. **Event Attendance QR Check-in**: Scan the Pass ID barcode/QR code with a smartphone camera at the venue to mark attendees "Present" in real-time.
3. **Sponsorship Banner Rails**: Display sponsors on the event's landing page, with budget trackers.
