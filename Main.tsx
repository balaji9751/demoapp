import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import StudentList from './components/StudentList';
import CourseList from './components/CourseList';
import AIAssistant from './components/AIAssistant';
import Faculty from './components/Faculty';
import Timetable from './components/Timetable';
import Attendance from './components/Attendance';
import Grades from './components/Grades';
import Events from './components/Events';
import Fees from './components/Fees';
import Hostel from './components/Hostel';
import Library from './components/Library';
import { Student, Course, Faculty as FacultyType, AppEvent, AttendanceRecord, FeeRecord } from './types';
import { STUDENTS, COURSES, FACULTY, EVENTS, ATTENDANCE, FEES } from './constants';

interface MainProps {
  onLogout: () => void;
}

const Main: React.FC<MainProps> = ({ onLogout }) => {
  const [activeView, setActiveView] = useState('dashboard');
  
  // Data state management
  const [students, setStudents] = useState<Student[]>(STUDENTS);
  const [courses, setCourses] = useState<Course[]>(COURSES);
  const [faculty, setFaculty] = useState<FacultyType[]>(FACULTY);
  const [events, setEvents] = useState<AppEvent[]>(EVENTS);
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>(ATTENDANCE);
  const [feeRecords, setFeeRecords] = useState<FeeRecord[]>(FEES);

  const viewTitles: { [key: string]: string } = {
    'dashboard': 'Dashboard',
    'students': 'Student Management',
    'courses': 'Course Catalog',
    'ai-assistant': 'AI Assistant',
    'faculty': 'Faculty Management',
    'timetable': 'Class Timetable',
    'attendance': 'Attendance Tracking',
    'grades': 'Grading & Assessments',
    'events': 'University Events',
    'fees': 'Fee Management',
    'hostel': 'Hostel Management',
    'library': 'Library Management'
  };

  // Student CRUD operations
  const handleAddStudent = (student: Omit<Student, 'id'>) => {
    setStudents([...students, { ...student, id: crypto.randomUUID() }]);
  };
  const handleUpdateStudent = (updatedStudent: Student) => {
    setStudents(students.map(s => s.id === updatedStudent.id ? updatedStudent : s));
  };
  const handleDeleteStudent = (studentId: string) => {
    setStudents(students.filter(s => s.id !== studentId));
  };

  // Faculty CRUD operations
  const handleAddFaculty = (facultyMember: Omit<FacultyType, 'id'>) => {
    setFaculty([...faculty, { ...facultyMember, id: crypto.randomUUID() }]);
  };
  const handleUpdateFaculty = (updatedFaculty: FacultyType) => {
    setFaculty(faculty.map(f => f.id === updatedFaculty.id ? updatedFaculty : f));
  };
  const handleDeleteFaculty = (facultyId: string) => {
    setFaculty(faculty.filter(f => f.id !== facultyId));
  };
  
  // Events CRUD
  const handleAddEvent = (event: Omit<AppEvent, 'id'>) => {
    setEvents([...events, { ...event, id: crypto.randomUUID() }]);
  };
  const handleUpdateEvent = (updatedEvent: AppEvent) => {
    setEvents(events.map(e => e.id === updatedEvent.id ? updatedEvent : e));
  };
  const handleDeleteEvent = (eventId: string) => {
    setEvents(events.filter(e => e.id !== eventId));
  };

  // Attendance CRUD
  const handleAddAttendance = (record: Omit<AttendanceRecord, 'id'>) => {
    setAttendanceRecords([...attendanceRecords, { ...record, id: crypto.randomUUID() }]);
  };
  const handleUpdateAttendance = (updatedRecord: AttendanceRecord) => {
    setAttendanceRecords(attendanceRecords.map(r => r.id === updatedRecord.id ? updatedRecord : r));
  };
  const handleDeleteAttendance = (recordId: string) => {
    setAttendanceRecords(attendanceRecords.filter(r => r.id !== recordId));
  };
  
  // Fees CRUD
  const handleAddFee = (record: Omit<FeeRecord, 'id'>) => {
    setFeeRecords([...feeRecords, { ...record, id: crypto.randomUUID() }]);
  };
  const handleUpdateFee = (updatedRecord: FeeRecord) => {
    setFeeRecords(feeRecords.map(r => r.id === updatedRecord.id ? updatedRecord : r));
  };
  const handleDeleteFee = (recordId: string) => {
    setFeeRecords(feeRecords.filter(r => r.id !== recordId));
  };

  const renderContent = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard students={students} courses={courses} faculty={faculty} events={events} />;
      case 'students':
        return <StudentList students={students} courses={courses} onAddStudent={handleAddStudent} onUpdateStudent={handleUpdateStudent} onDeleteStudent={handleDeleteStudent} />;
      case 'courses':
        return <CourseList courses={courses} />;
      case 'ai-assistant':
        return <AIAssistant students={students} courses={courses} />;
      case 'faculty':
        return <Faculty faculty={faculty} onAddFaculty={handleAddFaculty} onUpdateFaculty={handleUpdateFaculty} onDeleteFaculty={handleDeleteFaculty} />;
      case 'timetable':
        return <Timetable />;
      case 'attendance':
        return <Attendance attendanceRecords={attendanceRecords} students={students} courses={courses} onAddRecord={handleAddAttendance} onUpdateRecord={handleUpdateAttendance} onDeleteRecord={handleDeleteAttendance}/>;
      case 'grades':
        return <Grades />;
      case 'events':
        return <Events events={events} onAddEvent={handleAddEvent} onUpdateEvent={handleUpdateEvent} onDeleteEvent={handleDeleteEvent} />;
      case 'fees':
        return <Fees feeRecords={feeRecords} students={students} onAddFee={handleAddFee} onUpdateFee={handleUpdateFee} onDeleteFee={handleDeleteFee} />;
      case 'hostel':
        return <Hostel />;
      case 'library':
        return <Library />;
      default:
        return <Dashboard students={students} courses={courses} faculty={faculty} events={events}/>;
    }
  };

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200">
      <Sidebar activeView={activeView} setActiveView={setActiveView} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header onLogout={onLogout} viewTitle={viewTitles[activeView] || 'Dashboard'} />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 dark:bg-gray-900 p-6">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default Main;
