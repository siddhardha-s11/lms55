
export enum UserRole {
  STUDENT = 'student',
  TEACHER = 'teacher'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  password?: string; // Should not be stored in frontend state in a real app
}

export interface Course {
  id: string;
  title: string;
  description: string;
  duration: string;
  teacherId: string;
  enrolledStudentIds: string[];
}

export interface Assignment {
  id: string;
  courseId: string;
  title: string;
  description: string;
  dueDate: string;
}

export interface Submission {
  id: string;
  assignmentId: string;
  studentId: string;
  file: File | { name: string };
  submittedAt: Date;
  grade?: Grade;
}

export interface Grade {
  marks: number;
  feedback: string;
}
