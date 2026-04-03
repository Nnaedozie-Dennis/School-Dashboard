"use client";
import { useParams, useRouter } from "next/navigation";
import { useAppStore } from "@/lib/store";
import {
  ArrowLeft,
  Copy,
  RefreshCw,
  Users,
  AlertTriangle,
  UserMinus,
  Plus,
} from "lucide-react";
import { useState } from "react";

export default function ClassDetail() {
  const { id } = useParams();
  const router = useRouter();
  const {
    classes,
    subjects,
    users,
    enrollments,
    addEnrollment,
    deleteEnrollment,
  } = useAppStore();

  const cls = classes.find((c) => c.id === id);
  const subject = subjects.find((s) => s.id === cls?.subjectId);
  const teacher = users.find((t) => t.id === cls?.teacherId);

  const enrolledList = enrollments
    .filter((e) => e.classId === id)
    .map((e) => {
      const student = users.find((u) => u.id === e.studentId);
      return { enrollment: e, student };
    });

  const enrolledCount = enrolledList.length;
  const capacityPercent = cls ? (enrolledCount / cls.capacity) * 100 : 0;

  const [showEnrollModal, setShowEnrollModal] = useState(false);
  const [searchStudent, setSearchStudent] = useState("");
  const [confirmUnenroll, setConfirmUnenroll] = useState<string | null>(null);

  if (!cls)
    return <div className="p-10 text-red-500 text-xl">Class not found</div>;

  const isNearFull = capacityPercent >= 80;
  const isFull = capacityPercent >= 100;

  const availableStudents = users.filter(
    (u) =>
      u.role === "student" &&
      !enrolledList.some((e) => e.enrollment.studentId === u.id),
  );

  const filteredStudents = availableStudents.filter(
    (s) =>
      s.name.toLowerCase().includes(searchStudent.toLowerCase()) ||
      s.email.toLowerCase().includes(searchStudent.toLowerCase()),
  );

  const handleEnroll = (studentId: string) => {
    const success = addEnrollment({ studentId, classId: id as string });
    if (success) {
      alert(`Student enrolled successfully!`);
      setShowEnrollModal(false);
      setSearchStudent("");
    }
  };

  const handleUnenroll = (enrollmentId: string) => {
    if (confirm("Are you sure you want to unenroll this student?")) {
      deleteEnrollment(enrollmentId);
      setConfirmUnenroll(null);
    }
  };

  const copyInviteCode = () => {
    navigator.clipboard.writeText(cls.inviteCode);
    alert("Invite code copied to clipboard!");
  };

  return (
    <div className="max-w-6xl mx-auto">
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 text-gray-500 hover:text-black mb-6"
      >
        <ArrowLeft className="w-5 h-5" /> Back to Classes
      </button>

      <div className="flex justify-between items-start mb-10">
        <div>
          <h1 className="text-5xl font-bold">{cls.name}</h1>
          <p className="text-xl text-gray-500 mt-2">
            {subject?.name} • Taught by {teacher?.name}
          </p>
        </div>
        <span
          className={`px-6 py-2 rounded-3xl text-sm font-medium ${cls.status === "active" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}
        >
          {cls.status.toUpperCase()}
        </span>
      </div>

      {/* Capacity Section */}
      <div className="bg-white rounded-3xl p-8 mb-8 border">
        <div className="flex justify-between mb-4">
          <div className="flex items-center gap-3">
            <Users className="w-6 h-6 text-blue-600" />
            <span className="font-semibold text-lg">Class Capacity</span>
          </div>
          <span className="font-mono text-2xl font-bold">
            {enrolledCount} / {cls.capacity}
          </span>
        </div>

        <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
          <div
            className={`h-full transition-all ${isFull ? "bg-red-500" : isNearFull ? "bg-amber-500" : "bg-blue-600"}`}
            style={{ width: `${Math.min(capacityPercent, 100)}%` }}
          />
        </div>

        {isNearFull && (
          <div className="mt-3 flex items-center gap-2 text-amber-600 text-sm font-medium">
            <AlertTriangle className="w-4 h-4" />
            {isFull ? "Class is FULL" : "Nearly full — only a few seats left"}
          </div>
        )}
      </div>

      {/* Schedule + Invite Code */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
        <div className="bg-white rounded-3xl p-8">
          <h3 className="font-semibold text-lg mb-3">Schedule</h3>
          <p className="text-gray-700">{cls.schedule}</p>
        </div>

        <div className="bg-white rounded-3xl p-8">
          <h3 className="font-semibold text-lg mb-3">Invite Code</h3>
          <div className="flex items-center justify-between bg-gray-50 rounded-2xl p-6">
            <code className="font-mono text-4xl tracking-widest font-bold text-blue-600">
              {cls.inviteCode}
            </code>
            <div className="flex gap-2">
              <button
                onClick={copyInviteCode}
                className="p-4 hover:bg-gray-100 rounded-xl transition"
              >
                <Copy className="w-5 h-5" />
              </button>
              <button
                onClick={() => alert("Invite code regenerated!")}
                className="p-4 hover:bg-gray-100 rounded-xl transition"
              >
                <RefreshCw className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Enrolled Students */}
      <div className="bg-white rounded-3xl shadow p-8">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-semibold">
            Enrolled Students ({enrolledCount})
          </h3>
          <button
            onClick={() => setShowEnrollModal(true)}
            disabled={isFull}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-6 py-3 rounded-3xl text-sm font-medium transition"
          >
            <Plus className="w-4 h-4" /> Enroll Student
          </button>
        </div>

        {enrolledList.length > 0 ? (
          <div className="divide-y">
            {enrolledList.map(({ enrollment, student }) => (
              <div
                key={enrollment.id}
                className="flex items-center justify-between py-5"
              >
                <div>
                  <p className="font-medium">{student?.name}</p>
                  <p className="text-sm text-gray-500">{student?.email}</p>
                </div>
                <div className="flex items-center gap-6 text-sm text-gray-500">
                  <span>Enrolled: {enrollment.enrolledAt}</span>
                  <button
                    onClick={() => handleUnenroll(enrollment.id)}
                    className="flex items-center gap-1.5 text-red-600 hover:text-red-700 transition"
                  >
                    <UserMinus className="w-4 h-4" /> Unenroll
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 text-gray-400">
            No students enrolled yet
          </div>
        )}
      </div>

      {/* Enroll Student Modal */}
      {showEnrollModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-white rounded-3xl w-full max-w-lg p-8">
            <h2 className="text-2xl font-semibold mb-6">Enroll Student</h2>

            <input
              type="text"
              placeholder="Search students by name or email..."
              value={searchStudent}
              onChange={(e) => setSearchStudent(e.target.value)}
              className="w-full border border-gray-200 rounded-3xl px-6 py-4 mb-6"
            />

            <div className="max-h-96 overflow-auto">
              {filteredStudents.length > 0 ? (
                filteredStudents.map((student) => (
                  <div
                    key={student.id}
                    onClick={() => handleEnroll(student.id)}
                    className="flex justify-between items-center p-4 hover:bg-gray-50 rounded-2xl cursor-pointer border border-transparent hover:border-blue-200"
                  >
                    <div>
                      <p className="font-medium">{student.name}</p>
                      <p className="text-sm text-gray-500">{student.email}</p>
                    </div>
                    <span className="text-blue-600 text-sm font-medium">
                      Enroll →
                    </span>
                  </div>
                ))
              ) : (
                <p className="text-center py-8 text-gray-400">
                  No available students found
                </p>
              )}
            </div>

            <button
              onClick={() => {
                setShowEnrollModal(false);
                setSearchStudent("");
              }}
              className="mt-6 w-full py-4 border rounded-3xl font-medium"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
