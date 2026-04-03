"use client";
import { useParams, useRouter } from "next/navigation";
import { useAppStore } from "@/lib/store";
import Link from "next/link";
import { ArrowLeft, Users } from "lucide-react";

export default function SubjectDetail() {
  const { id } = useParams();
  const router = useRouter();
  const { subjects, departments, classes } = useAppStore();

  const subject = subjects.find((s) => s.id === id);
  const department = departments.find((d) => d.id === subject?.departmentId);
  const subjectClasses = classes.filter((c) => c.subjectId === id);

  if (!subject) return <div>Subject not found</div>;

  return (
    <div className="max-w-5xl mx-auto">
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 mb-6 text-gray-500 hover:text-black"
      >
        <ArrowLeft /> Back to Subjects
      </button>

      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-5xl font-bold">{subject.name}</h1>
          <p className="text-xl text-gray-500 mt-2">{department?.name}</p>
        </div>
      </div>

      <div className="mt-12">
        <h3 className="uppercase text-sm tracking-widest text-gray-500 mb-6">
          Classes ({subjectClasses.length})
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {subjectClasses.map((cls) => (
            <Link
              key={cls.id}
              href={`/classes/${cls.id}`}
              className="bg-white border rounded-3xl p-8 hover:border-blue-300 transition"
            >
              <div className="flex justify-between">
                <div>
                  <p className="font-semibold text-2xl">{cls.name}</p>
                  <p className="text-sm text-gray-500 mt-1">
                    Capacity: {cls.capacity}
                  </p>
                </div>
                <Users className="w-8 h-8 text-gray-300" />
              </div>
              <p className="text-xs mt-6 text-gray-400">
                Invite Code:{" "}
                <span className="font-mono font-medium text-black">
                  {cls.inviteCode}
                </span>
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
