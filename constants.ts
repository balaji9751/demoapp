import { Student, Course, Faculty, AppEvent, AttendanceRecord, FeeRecord } from './types';

// Mock data for courses offered
export const COURSES: Course[] = [
  { id: 'C101', name: 'Computer Science', department: 'Science & Engineering', credits: 4 },
  { id: 'C102', name: 'Mechanical Engineering', department: 'Science & Engineering', credits: 4 },
  { id: 'C201', name: 'Business Administration', department: 'Business School', credits: 3 },
  { id: 'C301', name: 'History of Art', department: 'Arts & Humanities', credits: 3 },
];

// Mock data for enrolled students
export const STUDENTS: Student[] = [
  { id: 'S001', name: 'Alice Johnson', email: 'alice@example.com', course: 'Computer Science', enrollmentYear: 2022 },
  { id: 'S002', name: 'Bob Smith', email: 'bob@example.com', course: 'Mechanical Engineering', enrollmentYear: 2021 },
  { id: 'S003', name: 'Charlie Brown', email: 'charlie@example.com', course: 'Business Administration', enrollmentYear: 2023 },
  { id: 'S004', name: 'Diana Prince', email: 'diana@example.com', course: 'Computer Science', enrollmentYear: 2022 },
];

// Mock data for faculty members
export const FACULTY: Faculty[] = [
    { id: 'F01', name: 'Dr. Alan Turing', email: 'alan.t@example.com', department: 'Science & Engineering', title: 'Professor' },
    { id: 'F02', name: 'Dr. Marie Curie', email: 'marie.c@example.com', department: 'Science & Engineering', title: 'Associate Professor' },
    { id: 'F03', name: 'Dr. Adam Smith', email: 'adam.s@example.com', department: 'Business School', title: 'Professor' },
];

// Mock data for university events
export const EVENTS: AppEvent[] = [
    { id: 'E01', title: 'Annual Tech Fest', date: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], category: 'Academic', description: 'A showcase of the latest tech innovations.' },
    { id: 'E02', title: 'University Sports Day', date: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], category: 'Sports', description: 'Inter-departmental sports competitions.' },
    { id: 'E03', title: 'Fall Semester Mixer', date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], category: 'Social', description: 'Welcome event for new and returning students.' },
];

// Mock data for attendance records
export const ATTENDANCE: AttendanceRecord[] = [
    { id: 'A01', studentId: 'S001', courseId: 'C101', date: new Date().toISOString().split('T')[0], status: 'Present' },
    { id: 'A02', studentId: 'S002', courseId: 'C102', date: new Date().toISOString().split('T')[0], status: 'Absent' },
    { id: 'A03', studentId: 'S004', courseId: 'C101', date: new Date().toISOString().split('T')[0], status: 'Late' },
];

// Mock data for fee records
export const FEES: FeeRecord[] = [
    { id: 'FEE01', studentId: 'S001', amount: 2500, dueDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], status: 'Unpaid' },
    { id: 'FEE02', studentId: 'S002', amount: 2300, dueDate: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], status: 'Overdue' },
    { id: 'FEE03', studentId: 'S003', amount: 2800, dueDate: new Date().toISOString().split('T')[0], status: 'Paid' },
];
