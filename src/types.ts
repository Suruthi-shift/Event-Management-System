// src/types.ts
// Shared TypeScript Interfaces for the Smart Event Management System

export type EventCategory = 'Technical' | 'Cultural' | 'Sports' | 'Workshop' | 'Seminar';
export type EventStatus = 'Active' | 'Completed' | 'Cancelled';

export interface Event {
  eventId: string; // Firestore document ID or field
  eventName: string;
  category: EventCategory;
  description: string;
  venue: string;
  organizer: string;
  eventDate: string; // YYYY-MM-DD
  startTime: string; // HH:MM
  endTime: string; // HH:MM
  maxParticipants: number;
  registrationDeadline: string; // YYYY-MM-DD
  status: EventStatus;
  posterImage: string;
  feeType: 'Free' | 'Paid';
  teamSize: number;
}

export interface Participant {
  participantId: string;
  name: string;
  email: string;
  phone: string;
  college: string;
  department: string;
  year: string;
  gender: string;
  registeredEventId: string; // References Event.eventId
  registrationDate: string; // ISO timestamp
}

export interface UserAccount {
  uid: string;
  name: string;
  email: string;
  phone?: string;
  college?: string;
  department?: string;
  year?: string;
  gender?: string;
  createdAt: string;
}

export interface DashboardStats {
  totalEvents: number;
  upcomingEvents: number;
  completedEvents: number;
  totalParticipants: number;
}
