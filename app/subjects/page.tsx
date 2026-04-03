"use client";
import { useState } from "react";
import { useAppStore } from "@/lib/store";
import { Plus, Edit, Trash2, Eye } from "lucide-react";
import Link from "next/link";

export default function SubjectsPage() {
  const {
    subjects,
    departments,
    addSubject,
    updateSubject,
    deleteSubject,
    getClassCountForSubject,
  } = useAppStore();

  const [search, setSearch] = useState("");
  const [deptFilter, setDeptFilter] = useState("");
  const [modal, setModal] = useState(false);
  const [editSub, setEditSub] = useState<any>(null);

  const filtered = subjects.filter((s) => {
    const matchSearch = s.name.toLowerCase().includes(search.toLowerCase());
    const matchDept = !deptFilter || s.departmentId === deptFilter;
    return matchSearch && matchDept;
  });

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-4xl font-semibold">Subjects</h1>
          <p className="text-gray-500">Manage all courses</p>
        </div>
        <button
          onClick={() => {
            setEditSub(null);
            setModal(true);
          }}
          className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3.5 rounded-3xl text-sm font-semibold"
        >
          <Plus className="w-4 h-4" /> New Subject
        </button>
      </div>

      <div className="flex gap-4 mb-6">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search subjects..."
          className="flex-1 bg-white border border-gray-200 rounded-3xl px-6 py-4"
        />
        <select
          value={deptFilter}
          onChange={(e) => setDeptFilter(e.target.value)}
          className="bg-white border border-gray-200 rounded-3xl px-6 py-4"
        >
          <option value="">All Departments</option>
          {departments.map((d) => (
            <option key={d.id} value={d.id}>
              {d.name}
            </option>
          ))}
        </select>
      </div>

      <div className="bg-white rounded-3xl shadow overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b text-xs uppercase text-gray-500 font-medium">
              <th className="text-left p-6">Subject Name</th>
              <th className="text-left p-6">Department</th>
              <th className="text-center p-6">Classes</th>
              <th className="p-6 w-40">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((subject) => {
              const dept = departments.find(
                (d) => d.id === subject.departmentId,
              );
              const classCount = getClassCountForSubject(subject.id);
              return (
                <tr key={subject.id} className="border-b hover:bg-gray-50">
                  <td className="p-6 font-medium">{subject.name}</td>
                  <td className="p-6 text-gray-600">{dept?.name}</td>
                  <td className="text-center p-6">
                    <span className="px-5 py-1 bg-purple-100 text-purple-700 rounded-2xl text-sm font-medium">
                      {classCount}
                    </span>
                  </td>
                  <td className="p-6 flex gap-4 justify-center">
                    <Link href={`/subjects/${subject.id}`}>
                      <Eye className="w-5 h-5 text-blue-600" />
                    </Link>
                    <button
                      onClick={() => {
                        setEditSub(subject);
                        setModal(true);
                      }}
                    >
                      <Edit className="w-5 h-5 text-amber-600" />
                    </button>
                    <button onClick={() => deleteSubject(subject.id)}>
                      <Trash2 className="w-5 h-5 text-red-600" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Subject Create/Edit Modal */}
      {modal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-white rounded-3xl w-full max-w-md p-8">
            <h2 className="text-2xl font-semibold mb-6">
              {editSub ? "Edit Subject" : "New Subject"}
            </h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const form = e.target as any;
                const payload = {
                  name: form.name.value,
                  departmentId: form.departmentId.value,
                };
                if (editSub) updateSubject(editSub.id, payload);
                else addSubject(payload);
                setModal(false);
              }}
            >
              <div className="space-y-6">
                <div>
                  <label className="block text-sm mb-2">Subject Name</label>
                  <input
                    name="name"
                    defaultValue={editSub?.name}
                    className="w-full border border-gray-200 rounded-2xl px-5 py-4"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm mb-2">Department</label>
                  <select
                    name="departmentId"
                    defaultValue={editSub?.departmentId}
                    className="w-full border border-gray-200 rounded-2xl px-5 py-4"
                    required
                  >
                    {departments.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="flex gap-3 mt-10">
                <button
                  type="button"
                  onClick={() => setModal(false)}
                  className="flex-1 py-4 border rounded-3xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-4 bg-blue-600 text-white rounded-3xl"
                >
                  Save Subject
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
