"use client";
import { useState } from "react";
import { useAppStore } from "@/lib/store";
import { Plus, Edit, Trash2, Eye } from "lucide-react";
import Link from "next/link";

export default function DepartmentsPage() {
  const {
    departments,
    getSubjectCount,
    getClassCountForDepartment,
    addDepartment,
    updateDepartment,
    deleteDepartment,
  } = useAppStore();

  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(false);
  const [editDept, setEditDept] = useState<any>(null);

  const filtered = departments.filter((d) =>
    d.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-4xl font-semibold">Departments</h1>
          <p className="text-gray-500">Manage academic departments</p>
        </div>
        <button
          onClick={() => {
            setEditDept(null);
            setModal(true);
          }}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3.5 rounded-3xl text-sm font-semibold"
        >
          <Plus className="w-4 h-4" /> New Department
        </button>
      </div>

      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search departments..."
        className="w-full bg-white border border-gray-200 rounded-3xl px-6 py-4 mb-6 focus:outline-none focus:border-blue-300"
      />

      <div className="bg-white rounded-3xl shadow overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b text-xs uppercase text-gray-500 font-medium">
              <th className="text-left p-6">Department Name</th>
              <th className="text-center p-6">Subjects</th>
              <th className="text-center p-6">Classes</th>
              <th className="p-6 w-40">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((dept) => {
              const subjCount = getSubjectCount(dept.id);
              const classCount = getClassCountForDepartment(dept.id);
              return (
                <tr
                  key={dept.id}
                  className="border-b last:border-none hover:bg-gray-50"
                >
                  <td className="p-6 font-medium">{dept.name}</td>
                  <td className="text-center p-6">
                    <span className="px-4 py-1 bg-blue-100 text-blue-700 rounded-2xl text-sm font-medium">
                      {subjCount}
                    </span>
                  </td>
                  <td className="text-center p-6">
                    <span className="px-4 py-1 bg-purple-100 text-purple-700 rounded-2xl text-sm font-medium">
                      {classCount}
                    </span>
                  </td>
                  <td className="p-6 flex gap-4 justify-center">
                    <Link
                      href={`/departments/${dept.id}`}
                      className="text-blue-600 hover:text-blue-700"
                    >
                      <Eye className="w-5 h-5" />
                    </Link>
                    <button
                      onClick={() => {
                        setEditDept(dept);
                        setModal(true);
                      }}
                      className="text-amber-600 hover:text-amber-700"
                    >
                      <Edit className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => deleteDepartment(dept.id)}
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
        {filtered.length === 0 && (
          <div className="p-12 text-center text-gray-400">
            No departments found
          </div>
        )}
      </div>

      {/* Create/Edit Modal */}
      {modal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-white rounded-3xl w-full max-w-md p-8">
            <h2 className="text-2xl font-semibold mb-6">
              {editDept ? "Edit Department" : "New Department"}
            </h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const form = e.target as any;
                const payload = { name: form.name.value };
                if (editDept) updateDepartment(editDept.id, payload);
                else addDepartment(payload);
                setModal(false);
              }}
            >
              <label className="block text-sm mb-2">Department Name</label>
              <input
                name="name"
                defaultValue={editDept?.name}
                className="w-full border border-gray-200 rounded-2xl px-5 py-4 text-lg"
                required
              />
              <div className="flex gap-3 mt-8">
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
                  Save Department
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
