-- Smart Event Management System - Database Schema SQL
-- Target Database: MySQL (XAMPP default)

CREATE DATABASE IF NOT EXISTS smart_event_db;
USE smart_event_db;

-- 1. Admin Table
CREATE TABLE IF NOT EXISTS admin (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. Events Table
CREATE TABLE IF NOT EXISTS events (
    id INT AUTO_INCREMENT PRIMARY KEY,
    event_id VARCHAR(20) NOT NULL UNIQUE, -- E.g., EV-001
    name VARCHAR(150) NOT NULL,
    category VARCHAR(50) NOT NULL,
    description TEXT NOT NULL,
    venue VARCHAR(150) NOT NULL,
    organizer VARCHAR(100) NOT NULL,
    event_date DATE NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    max_participants INT NOT NULL,
    registration_deadline DATE NOT NULL,
    status ENUM('Active', 'Completed', 'Cancelled') DEFAULT 'Active',
    poster_image VARCHAR(255) DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. Participants Table
CREATE TABLE IF NOT EXISTS participants (
    id INT AUTO_INCREMENT PRIMARY KEY,
    participant_id VARCHAR(20) NOT NULL UNIQUE, -- E.g., PR-1001
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    college VARCHAR(150) NOT NULL,
    department VARCHAR(100) NOT NULL,
    year VARCHAR(20) NOT NULL,
    gender VARCHAR(10) NOT NULL,
    registered_event VARCHAR(20) NOT NULL, -- references event_id (Events Table)
    registration_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (registered_event) REFERENCES events(event_id) ON DELETE CASCADE ON UPDATE CASCADE,
    UNIQUE KEY unique_participant_event (email, registered_event) -- prevents registering for the same event multiple times with the same email
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- --------------------------------------------------------
-- SEED DATA
-- --------------------------------------------------------

-- Insert Admin User (Default Username: admin@smart-events.com, Password: Admin123!)
-- Password Hash generated via password_hash('Admin123!', PASSWORD_BCRYPT)
INSERT INTO admin (name, email, password) VALUES
('Admin Officer', 'admin@smart-events.com', '$2y$10$YCo3uCWhE660gqH/W.yEheX8gqX7vH7b8P27/P57eYVb0u1P49D/K')
ON DUPLICATE KEY UPDATE id=id;

-- Insert Events
INSERT INTO events (event_id, name, category, description, venue, organizer, event_date, start_time, end_time, max_participants, registration_deadline, status, poster_image) VALUES
(
    'EV-001',
    'National Level Web-A-Thon 2026',
    'Technical',
    'An intense 24-hour hackathon where participants build modern full-stack web applications using cutting-edge technologies. Grand prizes worth $5,000 and internship opportunities are up for grabs.',
    'Main Auditorium, Block C',
    'Department of Computer Science',
    '2026-08-15',
    '09:00:00',
    '18:00:00',
    150,
    '2026-08-10',
    'Active',
    'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=1000'
),
(
    'EV-002',
    'Choreo Night & Fusion Dance',
    'Cultural',
    'Unleash your inner rhythm at the grandest inter-college choreography competition. Showcase classical, hip-hop, contemporary, or regional fusion dance forms.',
    'Open Air Theatre (OAT)',
    'Cultural Club & Arts Guild',
    '2026-09-05',
    '17:30:00',
    '22:00:00',
    300,
    '2026-08-30',
    'Active',
    'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&q=80&w=1000'
),
(
    'EV-003',
    'Artificial Intelligence Boot Camp',
    'Workshop',
    'Intensive hands-on workshop covering neural networks, deep learning models, and LLM orchestration. Guided by top researchers and industry pioneers.',
    'Seminar Hall - Block A',
    'AI Research Lab',
    '2026-06-20',
    '10:00:00',
    '16:00:00',
    80,
    '2026-06-18',
    'Completed',
    'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=1000'
),
(
    'EV-004',
    'Annual Inter-College Volleyball Cup',
    'Sports',
    'Gather your volleyball squad and battle it out in the high-stakes annual varsity cup. Standard tournament rules apply, prizes for top 3 teams.',
    'Indoor Sports Court 1',
    'Physical Education Department',
    '2026-07-28',
    '08:00:00',
    '17:00:00',
    16,
    '2026-07-25',
    'Active',
    'https://images.unsplash.com/photo-1592656094267-764a45160876?auto=format&fit=crop&q=80&w=1000'
)
ON DUPLICATE KEY UPDATE id=id;

-- Insert Participants
INSERT INTO participants (participant_id, name, email, phone, college, department, year, gender, registered_event, registration_date) VALUES
(
    'PR-1001',
    'Emily Watson',
    'emily.watson@college.edu',
    '9876543210',
    'National Institute of Technology',
    'Computer Science',
    '3rd Year',
    'Female',
    'EV-001',
    '2026-07-01 10:15:00'
),
(
    'PR-1002',
    'Alex Mercer',
    'alex.mercer@univ.edu',
    '8765432109',
    'State Engineering College',
    'Information Technology',
    '4th Year',
    'Male',
    'EV-001',
    '2026-07-02 14:30:00'
),
(
    'PR-1003',
    'Sophia Martinez',
    'sophia.m@arts.edu',
    '7654321098',
    'Metropolitan Arts College',
    'Visual Communication',
    '2nd Year',
    'Female',
    'EV-002',
    '2026-07-03 11:45:00'
)
ON DUPLICATE KEY UPDATE id=id;
