"use client";
import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useAppStore } from "@/lib/store";
import { Plus, Edit, Trash2, Eye } from "lucide-react";
import Link from "next/link";
import type { Role } from "@/lib/types";

export default function UsersPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [page, setPage] = useState(Number(searchParams.get("page")) || 1);
  const [sortBy, setSortBy] = useState(searchParams.get("sort") || "name");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">(
    (searchParams.get("order") as any) || "asc",
  );
  const { users, addUser, updateUser, deleteUser } = useAppStore();
  const [modal, setModal] = useState(false);
  const [editUser, setEditUser] = useState<any>(null);

  // const [statusFilter, setStatusFilter] =
  //   (useState < "all") | "active" | "inactive";

  // const [search, setSearch] = useState("");
  // const [roleFilter, setRoleFilter] = useState<"all" | Role>("all");

  const [search, setSearch] = useState(searchParams.get("q") || "");
  const [roleFilter, setRoleFilter] = useState<"all" | Role>(
    (searchParams.get("role") as any) || "all",
  );
  const [statusFilter, setStatusFilter] = useState<
    "all" | "active" | "inactive"
  >((searchParams.get("status") as any) || "all");

  const itemsPerPage = 10;

  // const filtered = users.filter((u) => {
  //   const matchSearch =
  //     u.name.toLowerCase().includes(search.toLowerCase()) ||
  //     u.email.toLowerCase().includes(search.toLowerCase());
  //   const matchRole = roleFilter === "all" || u.role === roleFilter;
  //   return matchSearch && matchRole;
  // });

  // Filter & Sort
  let filtered = users.filter((u) => {
    const matchSearch =
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase());
    const matchRole = roleFilter === "all" || u.role === roleFilter;
    const matchStatus = statusFilter === "all" || u.status === statusFilter;
    return matchSearch && matchRole && matchStatus;
  });

  // Sort
  filtered = [...filtered].sort((a, b) => {
    let valA: any = a[sortBy as keyof typeof a];
    let valB: any = b[sortBy as keyof typeof b];
    if (sortBy === "name") {
      valA = a.name.toLowerCase();
      valB = b.name.toLowerCase();
    }
    return sortOrder === "asc"
      ? String(valA).localeCompare(String(valB))
      : String(valB).localeCompare(String(valA));
  });

  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const paginatedUsers = filtered.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage,
  );

  // Sync URL
  useEffect(() => {
    const params = new URLSearchParams();
    if (search) params.set("q", search);
    if (roleFilter !== "all") params.set("role", roleFilter);
    if (statusFilter !== "all") params.set("status", statusFilter);
    if (page > 1) params.set("page", page.toString());
    params.set("sort", sortBy);
    params.set("order", sortOrder);

    router.push(`/users?${params.toString()}`, { scroll: false });
  }, [search, roleFilter, statusFilter, page, sortBy, sortOrder]);

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-4xl font-semibold">Users</h1>
          <p className="text-gray-500">
            {/* Manage admins, teachers &amp; students */}
            Manage all users • Page {page} of {totalPages}
          </p>
        </div>
        <button
          onClick={() => {
            setEditUser(null);
            setModal(true);
          }}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3.5 rounded-3xl text-sm font-semibold transition"
        >
          <Plus className="w-4 h-4" /> Add User
        </button>
      </div>

      {/* Filters & Sort */}
      <div className="flex flex-wrap gap-4 mb-6">
        <input
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          placeholder="Search name or email..."
          // className="flex-1 bg-white border border-gray-200 rounded-3xl px-6 py-4 text-sm focus:outline-none focus:border-blue-300"
          className="flex-1 min-w-70 bg-white border border-gray-200 rounded-3xl px-6 py-4"
        />
        <select
          value={roleFilter}
          onChange={(e) => {
            setRoleFilter(e.target.value as any);
            setPage(1);
          }}
          className="bg-white border border-gray-200 rounded-3xl px-6 py-4 text-sm"
        >
          <option value="all">All Roles</option>
          <option value="admin">Admin</option>
          <option value="teacher">Teacher</option>
          <option value="student">Student</option>
        </select>

        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value as any);
            setPage(1);
          }}
          className="bg-white border border-gray-200 rounded-3xl px-6 py-4"
        >
          <option value="all">All Status</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="bg-white border border-gray-200 rounded-3xl px-6 py-4"
        >
          <option value="name">Sort by Name</option>
          <option value="createdAt">Sort by Date</option>
        </select>

        <button
          onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
          className="bg-white border border-gray-200 rounded-3xl px-6 py-4"
        >
          {sortOrder === "asc" ? "↑ Asc" : "↓ Desc"}
        </button>
      </div>

      <div className="bg-white rounded-3xl shadow border border-gray-100 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b text-xs uppercase text-gray-500 font-medium">
              <th className="text-left p-6">Name</th>
              <th className="text-left p-6">Email</th>
              <th className="p-6">Role</th>
              <th className="p-6">Status</th>
              <th className="p-6 w-32">Actions</th>
            </tr>
          </thead>
          <tbody>
            {/* {filtered.map((user) => ( */}
            {paginatedUsers.map((user) => (
              <tr
                key={user.id}
                className="border-b last:border-none hover:bg-gray-50 transition"
              >
                <td className="p-6 font-medium">{user.name}</td>
                <td className="p-6 text-gray-600">{user.email}</td>
                <td className="p-6">
                  <span
                    className={`px-4 py-1 text-xs font-semibold rounded-2xl ${
                      user.role === "admin"
                        ? "bg-purple-100 text-purple-700"
                        : user.role === "teacher"
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-amber-100 text-amber-700"
                    }`}
                  >
                    {user.role}
                  </span>
                </td>
                <td className="p-6">
                  <span
                    className={`px-4 py-1 text-xs font-semibold rounded-2xl ${user.status === "active" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}
                  >
                    {user.status}
                  </span>
                </td>
                <td className="p-6 flex gap-4">
                  <Link
                    href={`/users/${user.id}`}
                    className="text-blue-600 hover:text-blue-700"
                  >
                    <Eye className="w-5 h-5" />
                  </Link>
                  <button
                    onClick={() => {
                      setEditUser(user);
                      setModal(true);
                    }}
                    className="text-amber-600 hover:text-amber-700"
                  >
                    <Edit className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => deleteUser(user.id)}
                    className="text-red-600 hover:text-red-700"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center gap-3 mt-8">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="px-5 py-3 border rounded-3xl disabled:opacity-50"
          >
            Previous
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              onClick={() => setPage(p)}
              className={`px-5 py-3 rounded-3xl ${p === page ? "bg-blue-600 text-white" : "border"}`}
            >
              {p}
            </button>
          ))}
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="px-5 py-3 border rounded-3xl disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}

      {/* Create/Edit Modal (full form) */}
      {modal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-white rounded-3xl w-full max-w-lg p-8">
            <h2 className="text-2xl font-semibold mb-6">
              {editUser ? "Edit User" : "New User"}
            </h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const form = e.target as any;
                const payload = {
                  name: form.name.value,
                  email: form.email.value,
                  role: form.role.value,
                  status: form.status.value,
                };
                if (editUser) updateUser(editUser.id, payload);
                else addUser(payload);
                setModal(false);
              }}
            >
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-sm mb-1">Full Name</label>
                  <input
                    name="name"
                    defaultValue={editUser?.name}
                    className="w-full border border-gray-200 rounded-2xl px-5 py-4"
                    required
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm mb-1">Email</label>
                  <input
                    name="email"
                    defaultValue={editUser?.email}
                    type="email"
                    className="w-full border border-gray-200 rounded-2xl px-5 py-4"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm mb-1">Role</label>
                  <select
                    name="role"
                    defaultValue={editUser?.role}
                    className="w-full border border-gray-200 rounded-2xl px-5 py-4"
                  >
                    <option value="admin">Admin</option>
                    <option value="teacher">Teacher</option>
                    <option value="student">Student</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm mb-1">Status</label>
                  <select
                    name="status"
                    defaultValue={editUser?.status}
                    className="w-full border border-gray-200 rounded-2xl px-5 py-4"
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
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
                  Save User
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
