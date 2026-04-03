// lib/store.ts
"use client";

import { create } from "zustand";
import { v4 as uuidv4 } from "uuid";
import type {
  User,
  Department,
  Subject,
  Class,
  Enrollment,
  Role,
} from "./types";

import {
  mockUsers,
  mockDepartments,
  mockSubjects,
  mockClasses,
  mockEnrollments,
} from "./mockData";

interface AppStore {
  users: User[];
  departments: Department[];
  subjects: Subject[];
  classes: Class[];
  enrollments: Enrollment[];
  currentUserRole: Role;

  // Users
  addUser: (data: Omit<User, "id" | "createdAt">) => void;
  updateUser: (id: string, updates: Partial<User>) => void;
  deleteUser: (id: string) => void;

  // Departments
  addDepartment: (data: Omit<Department, "id">) => void;
  updateDepartment: (id: string, updates: Partial<Department>) => void;
  deleteDepartment: (id: string) => boolean; // ← Changed to return boolean

  // Subjects
  addSubject: (data: Omit<Subject, "id">) => void;
  updateSubject: (id: string, updates: Partial<Subject>) => void;
  deleteSubject: (id: string) => boolean; // ← Changed to return boolean

  // Classes
  addClass: (data: Omit<Class, "id" | "createdAt" | "inviteCode">) => void;
  updateClass: (id: string, updates: Partial<Class>) => void;
  deleteClass: (id: string) => boolean;

  // Enrollments
  addEnrollment: (data: Omit<Enrollment, "id" | "enrolledAt">) => boolean;
  deleteEnrollment: (id: string) => void;

  // Helper getters
  getEnrolledCount: (classId: string) => number;
  getSubjectCount: (departmentId: string) => number;
  getClassCountForDepartment: (departmentId: string) => number;
  getClassCountForSubject: (subjectId: string) => number;

  setCurrentUserRole: (role: Role) => void;
}

export const useAppStore = create<AppStore>((set, get) => ({
  users: mockUsers,
  departments: mockDepartments,
  subjects: mockSubjects,
  classes: mockClasses,
  enrollments: mockEnrollments,
  currentUserRole: "admin",

  // ====================== USERS ======================
  addUser: (data) =>
    set((state) => ({
      users: [
        ...state.users,
        {
          ...data,
          id: uuidv4(),
          createdAt: new Date().toISOString().split("T")[0],
        },
      ],
    })),

  updateUser: (id, updates) =>
    set((state) => ({
      users: state.users.map((u) => (u.id === id ? { ...u, ...updates } : u)),
    })),

  deleteUser: (id) =>
    set((state) => ({ users: state.users.filter((u) => u.id !== id) })),

  // ====================== DEPARTMENTS ======================
  addDepartment: (data) =>
    set((state) => ({
      departments: [...state.departments, { ...data, id: uuidv4() }],
    })),

  updateDepartment: (id, updates) =>
    set((state) => ({
      departments: state.departments.map((d) =>
        d.id === id ? { ...d, ...updates } : d,
      ),
    })),

  deleteDepartment: (id) => {
    const subjectCount = get().getSubjectCount(id);
    if (subjectCount > 0) {
      alert(
        `Cannot delete department. It has ${subjectCount} subjects. Delete subjects first.`,
      );
      return false;
    }
    set((state) => ({
      departments: state.departments.filter((d) => d.id !== id),
    }));
    return true;
  },

  // ====================== SUBJECTS ======================
  addSubject: (data) =>
    set((state) => ({
      subjects: [...state.subjects, { ...data, id: uuidv4() }],
    })),

  updateSubject: (id, updates) =>
    set((state) => ({
      subjects: state.subjects.map((s) =>
        s.id === id ? { ...s, ...updates } : s,
      ),
    })),

  deleteSubject: (id) => {
    const classCount = get().getClassCountForSubject(id);
    if (classCount > 0) {
      alert(
        `Cannot delete subject. It has ${classCount} classes. Delete classes first.`,
      );
      return false;
    }
    set((state) => ({
      subjects: state.subjects.filter((s) => s.id !== id),
    }));
    return true;
  },

  // ====================== CLASSES ======================
  addClass: (data) =>
    set((state) => ({
      classes: [
        ...state.classes,
        {
          ...data,
          id: uuidv4(),
          createdAt: new Date().toISOString().split("T")[0],
          inviteCode:
            "CLS-" + Math.random().toString(36).substring(2, 8).toUpperCase(),
        },
      ],
    })),

  updateClass: (id, updates) =>
    set((state) => ({
      classes: state.classes.map((c) =>
        c.id === id ? { ...c, ...updates } : c,
      ),
    })),

  deleteClass: (id) => {
    const enrolled = get().getEnrolledCount(id);
    if (enrolled > 0) {
      alert(
        `Cannot delete class with ${enrolled} enrolled students. Unenroll them first.`,
      );
      return false;
    }
    set((state) => ({ classes: state.classes.filter((c) => c.id !== id) }));
    return true;
  },

  // ====================== ENROLLMENTS ======================
  addEnrollment: (data) => {
    const cls = get().classes.find((c) => c.id === data.classId);
    if (!cls) return false;

    const current = get().getEnrolledCount(data.classId);
    if (current >= cls.capacity) {
      alert("Class is full!");
      return false;
    }

    set((state) => ({
      enrollments: [
        ...state.enrollments,
        {
          ...data,
          id: uuidv4(),
          enrolledAt: new Date().toISOString().split("T")[0],
        },
      ],
    }));
    return true;
  },

  deleteEnrollment: (id) =>
    set((state) => ({
      enrollments: state.enrollments.filter((e) => e.id !== id),
    })),

  // ====================== HELPERS ======================
  getEnrolledCount: (classId) =>
    get().enrollments.filter((e) => e.classId === classId).length,

  getSubjectCount: (departmentId) =>
    get().subjects.filter((s) => s.departmentId === departmentId).length,

  getClassCountForDepartment: (departmentId) => {
    const deptSubjects = get().subjects.filter(
      (s) => s.departmentId === departmentId,
    );
    return get().classes.filter((c) =>
      deptSubjects.some((s) => s.id === c.subjectId),
    ).length;
  },

  getClassCountForSubject: (subjectId) =>
    get().classes.filter((c) => c.subjectId === subjectId).length,

  setCurrentUserRole: (role) => set({ currentUserRole: role }),
}));
