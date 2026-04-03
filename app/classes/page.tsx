"use client";
import { useState } from "react";
import { useAppStore } from "@/lib/store";
import { Plus, Edit, Trash2, Eye } from "lucide-react";
import Link from "next/link";
import type { ClassStatus } from "@/lib/types";

export default function ClassesPage() {
  const { classes, subjects, users, addClass, updateClass, deleteClass } =
    useAppStore();

  const [search, setSearch] = useState("");
  const [subjectFilter, setSubjectFilter] = useState("");
  const [teacherFilter, setTeacherFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | ClassStatus>("all");
  const [modal, setModal] = useState(false);
  const [editClass, setEditClass] = useState<any>(null);

  const teachers = users.filter((u) => u.role === "teacher");

  const filteredClasses = classes.filter((cls) => {
    const subject = subjects.find((s) => s.id === cls.subjectId);
    const teacher = users.find((t) => t.id === cls.teacherId);

    const matchSearch =
      cls.name.toLowerCase().includes(search.toLowerCase()) ||
      subject?.name.toLowerCase().includes(search.toLowerCase());

    const matchSubject = !subjectFilter || cls.subjectId === subjectFilter;
    const matchTeacher = !teacherFilter || cls.teacherId === teacherFilter;
    const matchStatus = statusFilter === "all" || cls.status === statusFilter;

    return matchSearch && matchSubject && matchTeacher && matchStatus;
  });

  const getEnrolled = (classId: string) =>
    useAppStore.getState().getEnrolledCount(classId);

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-4xl font-semibold">Classes</h1>
          <p className="text-gray-500">Manage all classroom sessions</p>
        </div>
        <button
          onClick={() => {
            setEditClass(null);
            setModal(true);
          }}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3.5 rounded-3xl text-sm font-semibold"
        >
          <Plus className="w-4 h-4" /> New Class
        </button>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search class or subject..."
          className="bg-white border border-gray-200 rounded-3xl px-6 py-4 focus:outline-none focus:border-blue-300"
        />
        <select
          value={subjectFilter}
          onChange={(e) => setSubjectFilter(e.target.value)}
          className="bg-white border border-gray-200 rounded-3xl px-6 py-4"
        >
          <option value="">All Subjects</option>
          {subjects.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
        <select
          value={teacherFilter}
          onChange={(e) => setTeacherFilter(e.target.value)}
          className="bg-white border border-gray-200 rounded-3xl px-6 py-4"
        >
          <option value="">All Teachers</option>
          {teachers.map((t) => (
            <option key={t.id} value={t.id}>
              {t.name}
            </option>
          ))}
        </select>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as any)}
          className="bg-white border border-gray-200 rounded-3xl px-6 py-4"
        >
          <option value="all">All Status</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>

        {/* <select
          value={capacityFilter}
          onChange={(e) => setCapacityFilter(e.target.value)}
          className="bg-white border border-gray-200 rounded-3xl px-6 py-4"
        >
          <option value="all">All Capacity</option>
          <option value="available">Available</option>
          <option value="nearly-full">Nearly Full</option>
          <option value="full">Full</option>
        </select> */}
      </div>

      <div className="bg-white rounded-3xl shadow overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b text-xs uppercase text-gray-500 font-medium">
              <th className="text-left p-6">Class Name</th>
              <th className="text-left p-6">Subject</th>
              <th className="text-left p-6">Teacher</th>
              <th className="text-center p-6">Capacity</th>
              <th className="text-center p-6">Status</th>
              <th className="p-6 w-40">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredClasses.map((cls) => {
              const subject = subjects.find((s) => s.id === cls.subjectId);
              const teacher = users.find((t) => t.id === cls.teacherId);
              const enrolled = getEnrolled(cls.id);
              const capacityPercent = (enrolled / cls.capacity) * 100;
//               const capacityFilter = useState('all'); // add this

// .filter(cls => {
//   if (capacityFilter === 'all') return true;
//   const enrolled = getEnrolled(cls.id);
//   const percent = (enrolled / cls.capacity) * 100;

//   if (capacityFilter === 'full') return percent >= 100;
//   if (capacityFilter === 'nearly-full') return percent >= 70 && percent < 100;
//   if (capacityFilter === 'available') return percent < 70;
//   return true;
// })

              return (
                <tr
                  key={cls.id}
                  className="border-b hover:bg-gray-50 last:border-none"
                >
                  <td className="p-6 font-medium">{cls.name}</td>
                  <td className="p-6 text-gray-600">{subject?.name}</td>
                  <td className="p-6">{teacher?.name}</td>
                  <td className="p-6">
                    <div className="flex items-center gap-3 justify-center">
                      <span className="font-mono font-semibold">
                        {enrolled}/{cls.capacity}
                      </span>
                      <div className="w-20 h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full transition-all ${
                            capacityPercent > 90
                              ? "bg-red-500"
                              : capacityPercent > 70
                                ? "bg-amber-500"
                                : "bg-blue-600"
                          }`}
                          style={{ width: `${capacityPercent}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="p-6 text-center">
                    <span
                      className={`px-5 py-1 rounded-2xl text-sm font-medium ${
                        cls.status === "active"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {cls.status}
                    </span>
                  </td>
                  <td className="p-6 flex gap-4 justify-center">
                    <Link
                      href={`/classes/${cls.id}`}
                      className="text-blue-600 hover:text-blue-700"
                    >
                      <Eye className="w-5 h-5" />
                    </Link>
                    <button
                      onClick={() => {
                        setEditClass(cls);
                        setModal(true);
                      }}
                      className="text-amber-600 hover:text-amber-700"
                    >
                      <Edit className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => deleteClass(cls.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Create / Edit Modal */}
      {modal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-white rounded-3xl w-full max-w-lg p-8">
            <h2 className="text-2xl font-semibold mb-6">
              {editClass ? "Edit Class" : "Create New Class"}
            </h2>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                const form = e.target as any;
                const payload = {
                  name: form.name.value,
                  subjectId: form.subjectId.value,
                  teacherId: form.teacherId.value,
                  capacity: parseInt(form.capacity.value),
                  schedule: form.schedule.value,
                  status: form.status.value as ClassStatus,
                };

                if (editClass) {
                  updateClass(editClass.id, payload);
                } else {
                  addClass(payload);
                }
                setModal(false);
              }}
            >
              <div className="space-y-6">
                <div>
                  <label className="block text-sm mb-2">Class Name</label>
                  <input
                    name="name"
                    defaultValue={editClass?.name}
                    required
                    className="w-full border border-gray-200 rounded-2xl px-5 py-4"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm mb-2">Subject</label>
                    <select
                      name="subjectId"
                      defaultValue={editClass?.subjectId}
                      required
                      className="w-full border border-gray-200 rounded-2xl px-5 py-4"
                    >
                      {subjects.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm mb-2">Teacher</label>
                    <select
                      name="teacherId"
                      defaultValue={editClass?.teacherId}
                      required
                      className="w-full border border-gray-200 rounded-2xl px-5 py-4"
                    >
                      {teachers.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm mb-2">Capacity</label>
                    <input
                      name="capacity"
                      type="number"
                      defaultValue={editClass?.capacity}
                      required
                      className="w-full border border-gray-200 rounded-2xl px-5 py-4"
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-2">Status</label>
                    <select
                      name="status"
                      defaultValue={editClass?.status}
                      className="w-full border border-gray-200 rounded-2xl px-5 py-4"
                    >
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm mb-2">Schedule</label>
                  <input
                    name="schedule"
                    defaultValue={editClass?.schedule}
                    placeholder="Mon & Wed 10:00 AM - 11:30 AM"
                    required
                    className="w-full border border-gray-200 rounded-2xl px-5 py-4"
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-10">
                <button
                  type="button"
                  onClick={() => setModal(false)}
                  className="flex-1 py-4 border rounded-3xl font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-4 bg-blue-600 text-white rounded-3xl font-medium"
                >
                  {editClass ? "Update Class" : "Create Class"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
