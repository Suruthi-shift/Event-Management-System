import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";

const app = express();
const PORT = 3000;

// Enable body parsers with limits for base64 poster uploads
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ limit: "10mb", extended: true }));

const DATA_DIR = path.join(process.cwd(), "data");
const EVENTS_FILE = path.join(DATA_DIR, "events.json");
const PARTICIPANTS_FILE = path.join(DATA_DIR, "participants.json");

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Initial seed data
const initialEvents = [
  {
    id: "EV-001",
    name: "National Level Web-A-Thon 2026",
    category: "Technical",
    description: "An intense 24-hour hackathon where participants build modern full-stack web applications using cutting-edge technologies. Grand prizes worth $5,000 and internship opportunities are up for grabs.",
    venue: "Main Auditorium, Block C",
    organizer: "Department of Computer Science",
    date: "2026-08-15",
    startTime: "09:00",
    endTime: "18:00",
    maxParticipants: 150,
    registrationDeadline: "2026-08-10",
    status: "Active",
    posterImage: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=1000"
  },
  {
    id: "EV-002",
    name: "Choreo Night & Fusion Dance",
    category: "Cultural",
    description: "Unleash your inner rhythm at the grandest inter-college choreography competition. Showcase classical, hip-hop, contemporary, or regional fusion dance forms.",
    venue: "Open Air Theatre (OAT)",
    organizer: "Cultural Club & Arts Guild",
    date: "2026-09-05",
    startTime: "17:30",
    endTime: "22:00",
    maxParticipants: 300,
    registrationDeadline: "2026-08-30",
    status: "Active",
    posterImage: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&q=80&w=1000"
  },
  {
    id: "EV-003",
    name: "Artificial Intelligence Boot Camp",
    category: "Workshop",
    description: "Intensive hands-on workshop covering neural networks, deep learning models, and LLM orchestration. Guided by top researchers and industry pioneers.",
    venue: "Seminar Hall - Block A",
    organizer: "AI Research Lab",
    date: "2026-06-20",
    startTime: "10:00",
    endTime: "16:00",
    maxParticipants: 80,
    registrationDeadline: "2026-06-18",
    status: "Completed",
    posterImage: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=1000"
  },
  {
    id: "EV-004",
    name: "Annual Inter-College Volleyball Cup",
    category: "Sports",
    description: "Gather your volleyball squad and battle it out in the high-stakes annual varsity cup. Standard tournament rules apply, prizes for top 3 teams.",
    venue: "Indoor Sports Court 1",
    organizer: "Physical Education Department",
    date: "2026-07-28",
    startTime: "08:00",
    endTime: "17:00",
    maxParticipants: 16,
    registrationDeadline: "2026-07-25",
    status: "Active",
    posterImage: "https://images.unsplash.com/photo-1592656094267-764a45160876?auto=format&fit=crop&q=80&w=1000"
  }
];

const initialParticipants = [
  {
    id: "PR-1001",
    name: "Emily Watson",
    email: "emily.watson@college.edu",
    phone: "9876543210",
    college: "National Institute of Technology",
    department: "Computer Science",
    year: "3rd Year",
    gender: "Female",
    registeredEvent: "EV-001",
    registrationDate: "2026-07-01T10:15:00.000Z"
  },
  {
    id: "PR-1002",
    name: "Alex Mercer",
    email: "alex.mercer@univ.edu",
    phone: "8765432109",
    college: "State Engineering College",
    department: "Information Technology",
    year: "4th Year",
    gender: "Male",
    registeredEvent: "EV-001",
    registrationDate: "2026-07-02T14:30:00.000Z"
  },
  {
    id: "PR-1003",
    name: "Sophia Martinez",
    email: "sophia.m@arts.edu",
    phone: "7654321098",
    college: "Metropolitan Arts College",
    department: "Visual Communication",
    year: "2nd Year",
    gender: "Female",
    registeredEvent: "EV-002",
    registrationDate: "2026-07-03T11:45:00.000Z"
  }
];

// Helper functions to read/write JSON files
function readEvents(): any[] {
  if (!fs.existsSync(EVENTS_FILE)) {
    fs.writeFileSync(EVENTS_FILE, JSON.stringify(initialEvents, null, 2));
    return initialEvents;
  }
  try {
    return JSON.parse(fs.readFileSync(EVENTS_FILE, "utf-8"));
  } catch (err) {
    return initialEvents;
  }
}

function writeEvents(data: any[]): void {
  fs.writeFileSync(EVENTS_FILE, JSON.stringify(data, null, 2));
}

function readParticipants(): any[] {
  if (!fs.existsSync(PARTICIPANTS_FILE)) {
    fs.writeFileSync(PARTICIPANTS_FILE, JSON.stringify(initialParticipants, null, 2));
    return initialParticipants;
  }
  try {
    return JSON.parse(fs.readFileSync(PARTICIPANTS_FILE, "utf-8"));
  } catch (err) {
    return initialParticipants;
  }
}

function writeParticipants(data: any[]): void {
  fs.writeFileSync(PARTICIPANTS_FILE, JSON.stringify(data, null, 2));
}

// Ensure files are seeded
readEvents();
readParticipants();

// API ROUTES

// Admin login
app.post("/api/admin/login", (req, res) => {
  const { email, password } = req.body;
  if (email === "admin@smart-events.com" && password === "Admin123!") {
    res.json({
      success: true,
      user: {
        email: "admin@smart-events.com",
        role: "admin",
        name: "Admin Officer"
      },
      token: "mock-session-jwt-token-12345"
    });
  } else {
    res.status(401).json({ success: false, message: "Invalid email or password" });
  }
});

// Stats endpoint
app.get("/api/stats", (req, res) => {
  const events = readEvents();
  const participants = readParticipants();

  const totalEvents = events.length;
  
  // Current time representation relative to 2026-07-07T03:03:45-07:00
  const now = new Date("2026-07-07T03:03:45-07:00");
  
  let upcomingCount = 0;
  let completedCount = 0;
  
  events.forEach(e => {
    // Determine status either by standard status field or date
    if (e.status === "Completed") {
      completedCount++;
    } else if (e.status === "Cancelled") {
      // Just exclude or keep separate
    } else {
      const eventDate = new Date(e.date + "T" + e.startTime);
      if (eventDate > now) {
        upcomingCount++;
      } else {
        completedCount++;
      }
    }
  });

  res.json({
    totalEvents,
    upcomingEvents: upcomingCount,
    completedEvents: completedCount,
    totalParticipants: participants.length
  });
});

// Events API
app.get("/api/events", (req, res) => {
  res.json(readEvents());
});

app.post("/api/events", (req, res) => {
  const events = readEvents();
  const newEvent = {
    id: `EV-${String(events.length + 1).padStart(3, "0")}`,
    ...req.body,
    status: req.body.status || "Active"
  };
  events.push(newEvent);
  writeEvents(events);
  res.status(201).json(newEvent);
});

app.put("/api/events/:id", (req, res) => {
  const { id } = req.params;
  const events = readEvents();
  const index = events.findIndex(e => e.id === id);
  if (index !== -1) {
    events[index] = { ...events[index], ...req.body, id }; // retain original ID
    writeEvents(events);
    res.json(events[index]);
  } else {
    res.status(404).json({ error: "Event not found" });
  }
});

app.delete("/api/events/:id", (req, res) => {
  const { id } = req.params;
  let events = readEvents();
  events = events.filter(e => e.id !== id);
  writeEvents(events);

  // Clean up participants registered for this event
  let participants = readParticipants();
  participants = participants.filter(p => p.registeredEvent !== id);
  writeParticipants(participants);

  res.json({ success: true, message: "Event and associated participants deleted successfully" });
});

// Participants API
app.get("/api/participants", (req, res) => {
  res.json(readParticipants());
});

app.post("/api/participants", (req, res) => {
  const participants = readParticipants();
  const events = readEvents();

  const { email, registeredEvent } = req.body;

  // Validate duplicate registration for same event
  const isDuplicate = participants.some(
    p => p.email.toLowerCase() === email.toLowerCase() && p.registeredEvent === registeredEvent
  );

  if (isDuplicate) {
    return res.status(400).json({
      error: "You have already registered for this event with this email address."
    });
  }

  // Validate registration deadline
  const targetEvent = events.find(e => e.id === registeredEvent);
  if (targetEvent) {
    const now = new Date("2026-07-07T03:03:45-07:00");
    const deadline = new Date(targetEvent.registrationDeadline + "T23:59:59");
    if (now > deadline) {
      return res.status(400).json({
        error: "Registration deadline for this event has already passed."
      });
    }

    // Validate max participants limit
    const currentRegCount = participants.filter(p => p.registeredEvent === registeredEvent).length;
    if (currentRegCount >= targetEvent.maxParticipants) {
      return res.status(400).json({
        error: "Registration full! Maximum participant limit reached for this event."
      });
    }
  } else {
    return res.status(404).json({ error: "Selected event not found." });
  }

  const newParticipant = {
    id: `PR-${1000 + participants.length + 1}`,
    ...req.body,
    registrationDate: new Date().toISOString()
  };

  participants.push(newParticipant);
  writeParticipants(participants);
  res.status(201).json(newParticipant);
});

app.delete("/api/participants/:id", (req, res) => {
  const { id } = req.params;
  let participants = readParticipants();
  participants = participants.filter(p => p.id !== id);
  writeParticipants(participants);
  res.json({ success: true, message: "Participant registration deleted successfully" });
});

// Endpoint to expose all PHP/SQL export files dynamically to the client-side Export Center
app.get("/api/export-files", (req, res) => {
  const exportPath = path.join(process.cwd(), "EventManagement_XAMPP");
  const filesToExpose = [
    { name: "database/schema.sql", label: "MySQL Database SQL Schema" },
    { name: "config/database.php", label: "PDO DB Connection Config" },
    { name: "index.php", label: "Participant Index View & Controller" },
    { name: "about.php", label: "Mission & About Page" },
    { name: "contact.php", label: "Contact Form & Coordinates" },
    { name: "register.php", label: "Student Registration Controller" },
    { name: "success.php", label: "Ticket Pass Badge Success" },
    { name: "login.php", label: "Admin Secure BCrypt Session Login" },
    { name: "logout.php", label: "Session Logout Controller" },
    { name: "admin/dashboard.php", label: "Admin Roster Dashboard Stats" },
    { name: "admin/manage-events.php", label: "Events CRUD Datagrid" },
    { name: "admin/add-event.php", label: "Create Event & Poster Uploader" },
    { name: "admin/edit-event.php", label: "Update Event Controller" },
    { name: "admin/delete-event.php", label: "Delete Event Cascade Trigger" },
    { name: "admin/participants.php", label: "View Registrations & Export Roster" },
    { name: "includes/header.php", label: "Responsive Navbar Header" },
    { name: "includes/footer.php", label: "Layout Closing Footer" },
    { name: "assets/css/style.css", label: "Cohesive Blue & White Stylesheet" },
    { name: "assets/js/validation.js", label: "Form Fields Validation JavaScript" },
    { name: "README.md", label: "XAMPP Setup & Testing Documentation Guide" }
  ];

  try {
    const filesContent = filesToExpose.map(f => {
      const fullPath = path.join(exportPath, f.name);
      const content = fs.existsSync(fullPath) ? fs.readFileSync(fullPath, "utf-8") : `// File not found at: ${f.name}`;
      return {
        key: f.name,
        label: f.label,
        content
      };
    });
    res.json(filesContent);
  } catch (err: any) {
    res.status(500).json({ error: "Failed to read export files", message: err.message });
  }
});

// START EXPRESS + VITE INTEGRATION
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
