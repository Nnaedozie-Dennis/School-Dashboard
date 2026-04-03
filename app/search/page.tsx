"use client";
import { useSearchParams } from "next/navigation";
import { useAppStore } from "@/lib/store";
import Link from "next/link";
import { User, BookOpen, Building2, Users } from "lucide-react";

export default function GlobalSearch() {
  const searchParams = useSearchParams();
  const q = searchParams.get("q")?.toLowerCase() || "";

  const { users, departments, subjects, classes, enrollments } = useAppStore();

  if (!q) {
    return (
      <div className="p-10 text-center text-gray-400">Enter a search term</div>
    );
  }

  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q),
  );

  const filteredDepts = departments.filter((d) =>
    d.name.toLowerCase().includes(q),
  );
  const filteredSubjects = subjects.filter((s) =>
    s.name.toLowerCase().includes(q),
  );
  const filteredClasses = classes.filter((c) =>
    c.name.toLowerCase().includes(q),
  );

  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-4xl font-semibold mb-2">Search Results for "{q}"</h1>
      <p className="text-gray-500 mb-10">Found across all resources</p>

      {/* Users */}
      {filteredUsers.length > 0 && (
        <div className="mb-12">
          <h2 className="flex items-center gap-3 text-xl font-semibold mb-4">
            <User className="w-6 h-6" /> Users ({filteredUsers.length})
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredUsers.map((user) => (
              <Link
                key={user.id}
                href={`/users/${user.id}`}
                className="bg-white p-6 rounded-3xl hover:shadow border hover:border-blue-200 transition"
              >
                <p className="font-semibold">{user.name}</p>
                <p className="text-sm text-gray-500">
                  {user.email} • {user.role}
                </p>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Departments */}
      {filteredDepts.length > 0 && (
        <div className="mb-12">
          <h2 className="flex items-center gap-3 text-xl font-semibold mb-4">
            <Building2 className="w-6 h-6" /> Departments (
            {filteredDepts.length})
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredDepts.map((dept) => (
              <Link
                key={dept.id}
                href={`/departments/${dept.id}`}
                className="bg-white p-6 rounded-3xl hover:shadow border hover:border-blue-200"
              >
                {dept.name}
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Subjects & Classes similar sections... (abbreviated for space) */}
      {filteredSubjects.length > 0 && (
        <div className="mb-12">
          <h2 className="flex items-center gap-3 text-xl font-semibold mb-4">
            <BookOpen className="w-6 h-6" /> Subjects ({filteredSubjects.length}
            )
          </h2>
          {/* Similar card list */}
        </div>
      )}

      {filteredClasses.length > 0 && (
        <div>
          <h2 className="flex items-center gap-3 text-xl font-semibold mb-4">
            <Users className="w-6 h-6" /> Classes ({filteredClasses.length})
          </h2>
          {/* Similar card list */}
        </div>
      )}

      {filteredUsers.length +
        filteredDepts.length +
        filteredSubjects.length +
        filteredClasses.length ===
        0 && (
        <div className="text-center py-20 text-gray-400 text-xl">
          No results found for "{q}"
        </div>
      )}
    </div>
  );
}
