"use client";
import { useParams, useRouter } from "next/navigation";
import { useAppStore } from "@/lib/store";
import Link from "next/link";
import { ArrowLeft, BookOpen } from "lucide-react";

export default function DepartmentDetail() {
  const { id } = useParams();
  const router = useRouter();
  const { departments, subjects, getClassCountForSubject } = useAppStore();

  const department = departments.find((d) => d.id === id);
  const deptSubjects = subjects.filter((s) => s.departmentId === id);

  if (!department)
    return <div className="p-10 text-red-500">Department not found</div>;

  return (
    <div className="max-w-5xl mx-auto">
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-6"
      >
        <ArrowLeft className="w-5 h-5" /> Back
      </button>

      <h1 className="text-5xl font-semibold mb-2">{department.name}</h1>
      <p className="text-gray-500 text-xl mb-10">
        {deptSubjects.length} Subjects
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {deptSubjects.length > 0 ? (
          deptSubjects.map((subject) => {
            const classCount = getClassCountForSubject(subject.id);
            return (
              <Link
                key={subject.id}
                href={`/subjects/${subject.id}`}
                className="bg-white border border-gray-100 rounded-3xl p-8 hover:border-blue-200 hover:shadow transition group"
              >
                <div className="flex items-start justify-between">
                  <BookOpen className="w-10 h-10 text-blue-600 mb-6" />
                  <span className="text-xs bg-gray-100 px-3 py-1 rounded-full">
                    {classCount} classes
                  </span>
                </div>
                <h3 className="font-semibold text-2xl group-hover:text-blue-600 transition">
                  {subject.name}
                </h3>
              </Link>
            );
          })
        ) : (
          <div className="col-span-full text-center py-20 text-gray-400">
            No subjects in this department yet.
          </div>
        )}
      </div>
    </div>
  );
}
