// lib/types.ts
export type Role = 'admin' | 'teacher' | 'student';
export type UserStatus = 'active' | 'inactive';
export type ClassStatus = 'active' | 'inactive';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  status: UserStatus;
  createdAt: string;
}

export interface Department {
  id: string;
  name: string;
}

export interface Subject {
  id: string;
  name: string;
  departmentId: string;
}

export interface Class {
  id: string;
  name: string;
  subjectId: string;
  teacherId: string;
  capacity: number;
  schedule: string;
  status: ClassStatus;
  inviteCode: string;
  createdAt: string;
}

export interface Enrollment {
  id: string;
  studentId: string;
  classId: string;
  enrolledAt: string;
}