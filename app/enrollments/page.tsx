// "use client";
// import { useState } from "react";
// import { useAppStore } from "@/lib/store";
// import { Trash2 } from "lucide-react";

// export default function EnrollmentsPage() {
//   const { enrollments, users, classes, deleteEnrollment } = useAppStore();
//   const [search, setSearch] = useState("");

//   const enrichedEnrollments = enrollments
//     .map((enr) => {
//       const student = users.find((u) => u.id === enr.studentId);
//       const cls = classes.find((c) => c.id === enr.classId);
//       return { ...enr, student, class: cls };
//     })
//     .filter(
//       (item) =>
//         item.student?.name.toLowerCase().includes(search.toLowerCase()) ||
//         item.class?.name.toLowerCase().includes(search.toLowerCase()),
//     );

//   return (
//     <div className="max-w-7xl mx-auto">
//       <div className="mb-8">
//         <h1 className="text-4xl font-semibold">All Enrollments</h1>
//         <p className="text-gray-500">
//           Overview of student enrollments across all classes
//         </p>
//       </div>

//       <input
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//         placeholder="Search by student or class name..."
//         className="w-full bg-white border border-gray-200 rounded-3xl px-6 py-4 mb-8"
//       />

//       <div className="bg-white rounded-3xl shadow overflow-hidden">
//         <table className="w-full">
//           <thead>
//             <tr className="border-b text-xs uppercase text-gray-500 font-medium">
//               <th className="text-left p-6">Student</th>
//               <th className="text-left p-6">Class</th>
//               <th className="text-left p-6">Enrolled Date</th>
//               <th className="text-center p-6">Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {enrichedEnrollments.map((item) => (
//               <tr
//                 key={item.id}
//                 className="border-b hover:bg-gray-50 last:border-none"
//               >
//                 <td className="p-6">
//                   <div>
//                     <p className="font-medium">{item.student?.name}</p>
//                     <p className="text-sm text-gray-500">
//                       {item.student?.email}
//                     </p>
//                   </div>
//                 </td>
//                 <td className="p-6 font-medium">{item.class?.name}</td>
//                 <td className="p-6 text-gray-600">{item.enrolledAt}</td>
//                 <td className="p-6 text-center">
//                   <button
//                     onClick={() => deleteEnrollment(item.id)}
//                     className="text-red-600 hover:text-red-700 transition"
//                   >
//                     <Trash2 className="w-5 h-5" />
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>

//         {enrichedEnrollments.length === 0 && (
//           <div className="p-20 text-center text-gray-400">
//             No enrollments found
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

"use client";
import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useAppStore } from "@/lib/store";
import { Trash2 } from "lucide-react";

export default function EnrollmentsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const { enrollments, users, classes, deleteEnrollment } = useAppStore();

  const [search, setSearch] = useState(searchParams.get("q") || "");
  const [fromDate, setFromDate] = useState(searchParams.get("from") || "");
  const [toDate, setToDate] = useState(searchParams.get("to") || "");

  // Filter logic
  const enriched = enrollments
    .map((enr) => ({
      ...enr,
      student: users.find((u) => u.id === enr.studentId),
      class: classes.find((c) => c.id === enr.classId),
    }))
    .filter((item) => {
      const matchSearch =
        !search ||
        item.student?.name.toLowerCase().includes(search.toLowerCase()) ||
        item.class?.name.toLowerCase().includes(search.toLowerCase());

      const matchDate =
        (!fromDate || item.enrolledAt >= fromDate) &&
        (!toDate || item.enrolledAt <= toDate);

      return matchSearch && matchDate;
    });

  // URL Sync (makes filters bookmarkable)
  useEffect(() => {
    const params = new URLSearchParams();
    if (search) params.set("q", search);
    if (fromDate) params.set("from", fromDate);
    if (toDate) params.set("to", toDate);

    router.push(`/enrollments?${params.toString()}`, { scroll: false });
  }, [search, fromDate, toDate, router]);

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-semibold">All Enrollments</h1>
        <p className="text-gray-500">
          Overview of student enrollments across all classes
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 mb-8">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search student or class name..."
          className="flex-1 min-w-[300px] bg-white border border-gray-200 rounded-3xl px-6 py-4 focus:outline-none focus:border-blue-300"
        />
        <input
          type="date"
          value={fromDate}
          onChange={(e) => setFromDate(e.target.value)}
          className="bg-white border border-gray-200 rounded-3xl px-6 py-4"
        />
        <input
          type="date"
          value={toDate}
          onChange={(e) => setToDate(e.target.value)}
          className="bg-white border border-gray-200 rounded-3xl px-6 py-4"
        />
      </div>

      {/* Table */}
      <div className="bg-white rounded-3xl shadow overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b text-xs uppercase text-gray-500 font-medium">
              <th className="text-left p-6">Student</th>
              <th className="text-left p-6">Class</th>
              <th className="text-left p-6">Enrolled Date</th>
              <th className="text-center p-6 w-24">Actions</th>
            </tr>
          </thead>
          <tbody>
            {enriched.map((item) => (
              <tr
                key={item.id}
                className="border-b hover:bg-gray-50 last:border-none"
              >
                <td className="p-6">
                  <div>
                    <p className="font-medium">{item.student?.name}</p>
                    <p className="text-sm text-gray-500">
                      {item.student?.email}
                    </p>
                  </div>
                </td>
                <td className="p-6 font-medium">{item.class?.name}</td>
                <td className="p-6 text-gray-600">{item.enrolledAt}</td>
                <td className="p-6 text-center">
                  <button
                    onClick={() => deleteEnrollment(item.id)}
                    className="text-red-600 hover:text-red-700 transition p-2"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {enriched.length === 0 && (
          <div className="p-20 text-center text-gray-400">
            No enrollments found
          </div>
        )}
      </div>
    </div>
  );
}