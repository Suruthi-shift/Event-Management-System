// src/lib/firebase.ts
// Production-quality client-side Firebase Mock Layer
// This file simulates Firebase Authentication and Firestore DB locally
// and documents security rules in compliance with requirements.

import { Event, Participant, UserAccount } from '../types';

// ==========================================
// 1. RAW FIREBASE AND FIRESTORE SECURITY RULES
// ==========================================
export const FIREBASE_AUTH_RULES = `
// Firebase Authentication Settings
// - Password length: Minimum 8 characters required
// - Session Persistence: LOCAL (persists after browser restarts)
// - Email Verification: Required for production activations
// - Accounts creation: Enabled for any valid email addresses
`;

export const FIRESTORE_SECURITY_RULES = `
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Helper: Is the user logged in?
    function iSAuthenticated() {
      return request.auth != null;
    }

    // Helper: Does the requesting user own this participant record?
    function isOwner(email) {
      return request.auth.token.email.lower() == email.lower();
    }

    // 1. Events Collection Rules:
    // - Anyone (even non-logged-in) can read/list events.
    // - Only authorized administrators (claims.admin == true) can write events.
    match /events/{eventId} {
      allow read: if true;
      allow write: if iSAuthenticated() && request.auth.token.admin == true;
    }

    // 2. Participants Collection Rules:
    // - Authenticated users can read their own registrations.
    // - Authenticated users can register for an event (write).
    // - Prevents users from registering under another user's email or identity.
    match /participants/{participantId} {
      allow read: if iSAuthenticated() && isOwner(resource.data.email);
      allow create: if iSAuthenticated() && isOwner(request.resource.data.email);
      allow update, delete: if iSAuthenticated() && isOwner(resource.data.email);
    }
  }
}
`;

// ==========================================
// 2. SEED EVENTS DATA
// ==========================================
const SEED_EVENTS: Event[] = [
  {
    eventId: "EV-001",
    eventName: "National WebHack 2026",
    category: "Technical",
    description: "An elite 24-hour hackathon where student teams design, develop, and present fully-fledged web solutions targeting real-world environmental or social issues. Generous prizes, food, and high-quality swags are fully sponsored by major tech partnerships.",
    venue: "Main Auditorium, Block C",
    organizer: "Department of Computer Science & Engineering",
    eventDate: "2026-08-15",
    startTime: "09:00",
    endTime: "18:00",
    maxParticipants: 120,
    registrationDeadline: "2026-08-10",
    status: "Active",
    posterImage: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=1000",
    feeType: "Free",
    teamSize: 4
  },
  {
    eventId: "EV-002",
    eventName: "Symphony Dance & Choreo",
    category: "Cultural",
    description: "Witness the clash of high-energy synchronized choreography! Teams across the region compete in multiple styles including Classical Fusion, Street/Hip-hop, and Contemporary thematic storytelling dance.",
    venue: "Main Campus Open Air Theatre (OAT)",
    organizer: "Student Fine Arts Guild & Cultural Society",
    eventDate: "2026-09-02",
    startTime: "17:30",
    endTime: "21:30",
    maxParticipants: 350,
    registrationDeadline: "2026-08-28",
    status: "Active",
    posterImage: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&q=80&w=1000",
    feeType: "Paid",
    teamSize: 8
  },
  {
    eventId: "EV-003",
    eventName: "Deep Learning & Generative AI Workshop",
    category: "Workshop",
    description: "Hands-on masterclass starting from core neural network training to orchestrating Gemini API pipelines, fine-tuning lightweight models, and deploying agentic services on server-side architecture.",
    venue: "Seminar Hall, Block A",
    organizer: "AI Research Division & IEEE Student Branch",
    eventDate: "2026-07-24",
    startTime: "10:00",
    endTime: "16:00",
    maxParticipants: 75,
    registrationDeadline: "2026-07-22",
    status: "Active",
    posterImage: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=1000",
    feeType: "Free",
    teamSize: 1
  },
  {
    eventId: "EV-004",
    eventName: "Varsity Volleyball Cup Championship",
    category: "Sports",
    description: "The ultimate tournament of spikes and digs! Cheer for your favorite varsity volleyball teams as they duel in intense, double-elimination brackets. Championship trophies and sports gear to be won.",
    venue: "Indoor Sports Court, Ground Floor",
    organizer: "Physical Education & Athletic Council",
    eventDate: "2026-07-30",
    startTime: "08:30",
    endTime: "17:00",
    maxParticipants: 16,
    registrationDeadline: "2026-07-28",
    status: "Active",
    posterImage: "https://images.unsplash.com/photo-1592656094267-764a45160876?auto=format&fit=crop&q=80&w=1000",
    feeType: "Free",
    teamSize: 6
  },
  {
    eventId: "EV-005",
    eventName: "Cybersecurity Defense Seminar",
    category: "Seminar",
    description: "A series of lectures led by enterprise security experts exploring modern threat matrices, cloud-native intrusion detection, secure authentication architectures, and defensive reverse-engineering practices.",
    venue: "Conference Room B, Admin Block",
    organizer: "Information Assurance Club",
    eventDate: "2026-06-12",
    startTime: "11:00",
    endTime: "14:00",
    maxParticipants: 100,
    registrationDeadline: "2026-06-10",
    status: "Completed",
    posterImage: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1000",
    feeType: "Free",
    teamSize: 1
  },
  {
    eventId: "EV-006",
    eventName: "Robo-Soccer League 2026",
    category: "Technical",
    description: "Build, program, and pilot micro-robotic vehicles to battle on an automated mini-soccer arena. Matches are timed and refereeing will be done via high-speed overhead object detection cameras.",
    venue: "Innovation Hub Sandbox",
    organizer: "Robotics & Electronics Syndicate",
    eventDate: "2026-08-20",
    startTime: "10:00",
    endTime: "17:30",
    maxParticipants: 32,
    registrationDeadline: "2026-08-17",
    status: "Active",
    posterImage: "https://images.unsplash.com/photo-1561557944-6e7860d1a7eb?auto=format&fit=crop&q=80&w=1000",
    feeType: "Paid",
    teamSize: 3
  }
];

// ==========================================
// 3. PERSISTENT LOCALSTORAGE DB UTILS
// ==========================================
const LS_EVENTS_KEY = 'sems_events_db';
const LS_PARTICIPANTS_KEY = 'sems_participants_db';
const LS_USERS_KEY = 'sems_users_db';
const LS_CURRENT_USER_KEY = 'sems_current_user';

// Get current date representation in 2026 format (for Event Tracking: Mark Completed)
const getTodayDateString = (): string => {
  // Hardcoded current local time for simulation: 2026-07-07
  return "2026-07-07";
};

export const initLocalStorageDB = () => {
  if (!localStorage.getItem(LS_EVENTS_KEY)) {
    localStorage.setItem(LS_EVENTS_KEY, JSON.stringify(SEED_EVENTS));
  }
  if (!localStorage.getItem(LS_PARTICIPANTS_KEY)) {
    localStorage.setItem(LS_PARTICIPANTS_KEY, JSON.stringify([]));
  }
  if (!localStorage.getItem(LS_USERS_KEY)) {
    // Seed some mock accounts
    const initialUsers: UserAccount[] = [
      {
        uid: "usr-001",
        name: "Sruthi Prasanna",
        email: "prsuruthi6@gmail.com",
        phone: "9876543210",
        college: "Engineering College of Excellence",
        department: "Information Technology",
        year: "3rd Year",
        gender: "Female",
        createdAt: "2026-07-01T10:00:00.000Z"
      },
      {
        uid: "usr-002",
        name: "Demo Student",
        email: "student@smart-events.com",
        phone: "9999888877",
        college: "State Science Academy",
        department: "Computer Science",
        year: "2nd Year",
        gender: "Male",
        createdAt: "2026-07-05T12:00:00.000Z"
      }
    ];
    localStorage.setItem(LS_USERS_KEY, JSON.stringify(initialUsers));
  }
};

// Auto-update event status based on current date (2026-07-07)
export const getEvents = (): Event[] => {
  initLocalStorageDB();
  const raw = localStorage.getItem(LS_EVENTS_KEY);
  if (!raw) return [];
  const events: Event[] = JSON.parse(raw);
  const today = getTodayDateString();

  // Dynamic Event Tracking: Mark events as Completed after eventDate
  let changed = false;
  const updatedEvents = events.map(e => {
    if (e.status === 'Active' && e.eventDate < today) {
      changed = true;
      return { ...e, status: 'Completed' as const };
    }
    return e;
  });

  if (changed) {
    localStorage.setItem(LS_EVENTS_KEY, JSON.stringify(updatedEvents));
  }

  return updatedEvents;
};

export const getParticipants = (): Participant[] => {
  initLocalStorageDB();
  const raw = localStorage.getItem(LS_PARTICIPANTS_KEY);
  return raw ? JSON.parse(raw) : [];
};

// ==========================================
// 4. MOCK AUTHENTICATION SYSTEM
// ==========================================
export const mockAuth = {
  // Register a new user
  signUp: (name: string, email: string, phone: string, college: string, department: string, year: string, gender: string): { success: boolean; user?: UserAccount; error?: string } => {
    initLocalStorageDB();
    const rawUsers = localStorage.getItem(LS_USERS_KEY) || "[]";
    const users: UserAccount[] = JSON.parse(rawUsers);

    const emailLower = email.trim().toLowerCase();
    if (users.some(u => u.email.toLowerCase() === emailLower)) {
      return { success: false, error: "An account with this email address already exists." };
    }

    const newUser: UserAccount = {
      uid: "usr-" + Math.random().toString(36).substring(2, 9),
      name: name.trim(),
      email: emailLower,
      phone: phone.trim(),
      college: college.trim(),
      department: department.trim(),
      year,
      gender,
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    localStorage.setItem(LS_USERS_KEY, JSON.stringify(users));

    // Sign them in automatically
    localStorage.setItem(LS_CURRENT_USER_KEY, JSON.stringify(newUser));
    return { success: true, user: newUser };
  },

  // Log in user
  signIn: (email: string): { success: boolean; user?: UserAccount; error?: string } => {
    initLocalStorageDB();
    const rawUsers = localStorage.getItem(LS_USERS_KEY) || "[]";
    const users: UserAccount[] = JSON.parse(rawUsers);

    const emailLower = email.trim().toLowerCase();
    const foundUser = users.find(u => u.email.toLowerCase() === emailLower);

    if (!foundUser) {
      return { success: false, error: "No account found with this email. Please sign up first." };
    }

    // Set persistence session
    localStorage.setItem(LS_CURRENT_USER_KEY, JSON.stringify(foundUser));
    return { success: true, user: foundUser };
  },

  // Logout
  signOut: () => {
    localStorage.removeItem(LS_CURRENT_USER_KEY);
  },

  // Get current user session
  getCurrentUser: (): UserAccount | null => {
    initLocalStorageDB();
    const raw = localStorage.getItem(LS_CURRENT_USER_KEY);
    return raw ? JSON.parse(raw) : null;
  }
};

// ==========================================
// 5. MOCK FIRESTORE DATABASE OPERATIONS
// ==========================================
export const mockFirestore = {
  // Add a new participant registration for an event
  registerForEvent: (eventId: string, participantData: Omit<Participant, 'participantId' | 'registrationDate'>): { success: boolean; participantId?: string; error?: string } => {
    initLocalStorageDB();
    const participants = getParticipants();
    const events = getEvents();

    const targetEvent = events.find(e => e.eventId === eventId);
    if (!targetEvent) {
      return { success: false, error: "Selected event does not exist." };
    }

    const emailLower = participantData.email.trim().toLowerCase();

    // Event Registration validation: Prevent duplicate registrations
    const isDuplicate = participants.some(
      p => p.registeredEventId === eventId && p.email.toLowerCase() === emailLower
    );

    if (isDuplicate) {
      return { success: false, error: "You are already registered for this event with this email address." };
    }

    // Event Registration validation: Check Registration Deadline
    const today = getTodayDateString();
    if (targetEvent.registrationDeadline < today) {
      return { success: false, error: `Registration deadline (${targetEvent.registrationDeadline}) for this event has passed.` };
    }

    // Event Registration validation: Check Max Limit
    const currentCount = participants.filter(p => p.registeredEventId === eventId).length;
    if (currentCount >= targetEvent.maxParticipants) {
      return { success: false, error: "This event has reached its maximum participant limit." };
    }

    // Register successfully
    const newParticipantId = "REG-" + Math.floor(100000 + Math.random() * 900000);
    const newParticipant: Participant = {
      ...participantData,
      email: emailLower,
      participantId: newParticipantId,
      registeredEventId: eventId,
      registrationDate: new Date().toISOString()
    };

    participants.push(newParticipant);
    localStorage.setItem(LS_PARTICIPANTS_KEY, JSON.stringify(participants));

    return { success: true, participantId: newParticipantId };
  },

  // Get registrations for a specific user email
  getRegistrationsForUser: (email: string): Participant[] => {
    const participants = getParticipants();
    const emailLower = email.toLowerCase();
    return participants.filter(p => p.email.toLowerCase() === emailLower);
  },

  // Create/Add a custom event
  createEvent: (eventData: Omit<Event, 'eventId'>): { success: boolean; event?: Event; error?: string } => {
    const events = getEvents();
    const newId = `EV-${String(events.length + 1).padStart(3, "0")}`;
    const newEvent: Event = {
      ...eventData,
      eventId: newId
    };

    events.push(newEvent);
    localStorage.setItem(LS_EVENTS_KEY, JSON.stringify(events));
    return { success: true, event: newEvent };
  }
};
