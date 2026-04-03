"use client";
import { useParams } from "next/navigation";
import { useAppStore } from "@/lib/store";

export default function UserDetail() {
  const { id } = useParams();
  const { users, classes, enrollments } = useAppStore();
  const user = users.find((u) => u.id === id);

  if (!user) return <div className="p-8 text-red-500">User not found</div>;

  const userClasses =
    user.role === "teacher" ? classes.filter((c) => c.teacherId === id) : [];
  const userEnrollments =
    user.role === "student"
      ? enrollments.filter((e) => e.studentId === id)
      : [];

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-3xl p-10">
      <h1 className="text-4xl font-semibold mb-2">{user.name}</h1>
      <p className="text-gray-500 mb-8">
        {user.email} • {user.role}
      </p>

      <div className="grid grid-cols-2 gap-8">
        <div>
          <h3 className="uppercase text-xs tracking-widest mb-3">Profile</h3>
          <p>
            <span className="text-gray-500">Status:</span>{" "}
            <span className="font-medium">{user.status}</span>
          </p>
          <p>
            <span className="text-gray-500">Joined:</span> {user.createdAt}
          </p>
        </div>
        {user.role === "teacher" && (
          <div>
            <h3 className="uppercase text-xs tracking-widest mb-3">
              Assigned Classes ({userClasses.length})
            </h3>
            <ul className="space-y-2">
              {userClasses.map((c) => (
                <li key={c.id} className="text-sm">
                  {c.name}
                </li>
              ))}
            </ul>
          </div>
        )}
        {user.role === "student" && (
          <div>
            <h3 className="uppercase text-xs tracking-widest mb-3">
              Enrolled Classes ({userEnrollments.length})
            </h3>
            {/* similar list */}
          </div>
        )}
      </div>
    </div>
  );
}
