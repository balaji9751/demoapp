// This file defines the core data structures used throughout the application.

export interface Student {
  id: string;
  name: string;
  email: string;
  course: string;
  enrollmentYear: number;
}

export interface Course {
  id: string;
  name: string;
  department: string;
  credits: number;
}

export interface Faculty {
  id: string;
  name: string;
  email: string;
  department: 'Science & Engineering' | 'Business School' | 'Arts & Humanities';
  title: 'Professor' | 'Associate Professor' | 'Assistant Professor' | 'Lecturer';
}

export type EventCategory = 'Academic' | 'Social' | 'Sports' | 'Other';

export interface AppEvent {
  id: string;
  title: string;
  date: string; // ISO string format YYYY-MM-DD
  category: EventCategory;
  description: string;
}

export type AttendanceStatus = 'Present' | 'Absent' | 'Late';

export interface AttendanceRecord {
  id: string;
  studentId: string;
  courseId: string;
  date: string; // ISO string format YYYY-MM-DD
  status: AttendanceStatus;
}

export type FeeStatus = 'Paid' | 'Unpaid' | 'Overdue';

export interface FeeRecord {
  id: string;
  studentId: string;
  amount: number;
  dueDate: string; // ISO string format YYYY-MM-DD
  status: FeeStatus;
}
