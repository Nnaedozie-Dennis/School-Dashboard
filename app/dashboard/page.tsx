"use client";
import { useAppStore } from "@/lib/store";
import AnimatedCounter from "@/components/AnimatedCounter";
import {
  Users,
  BookOpen,
  UserPlus,
  Building2,
  TrendingUp,
  Clock,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

export default function Dashboard() {
  const { users, departments, classes, enrollments, subjects } = useAppStore();

  const totalUsers = users.length;
  const totalClasses = classes.length;
  const totalEnrollments = enrollments.length;
  const totalDepartments = departments.length;

  const activeClasses = classes.filter((c) => c.status === "active").length;

  // User Distribution (Pie Chart)
  const userDistribution = [
    {
      name: "Students",
      value: users.filter((u) => u.role === "student").length,
      color: "#3b82f6",
    },
    {
      name: "Teachers",
      value: users.filter((u) => u.role === "teacher").length,
      color: "#10b981",
    },
    {
      name: "Admins",
      value: users.filter((u) => u.role === "admin").length,
      color: "#8b5cf6",
    },
  ];

  // Classes by Department (Bar Chart)
  const classesByDept = departments.map((dept) => {
    const deptSubjects = subjects.filter((s) => s.departmentId === dept.id);
    const count = classes.filter((c) =>
      deptSubjects.some((s) => s.id === c.subjectId),
    ).length;
    return { name: dept.name.split(" ")[0], count };
  });

  // Capacity Status (Donut Chart)
  const fullClasses = classes.filter((c) => {
    const enrolled = enrollments.filter((e) => e.classId === c.id).length;
    return enrolled >= c.capacity;
  }).length;

  const capacityData = [
    {
      name: "Available Seats",
      value: totalClasses - fullClasses,
      color: "#3b82f6",
    },
    { name: "Full Classes", value: fullClasses, color: "#ef4444" },
  ];

  // Mock Enrollment Trends (Last 7 days)
  const enrollmentTrends = [
    { day: "Mon", enrollments: 12 },
    { day: "Tue", enrollments: 19 },
    { day: "Wed", enrollments: 15 },
    { day: "Thu", enrollments: 25 },
    { day: "Fri", enrollments: 22 },
    { day: "Sat", enrollments: 8 },
    { day: "Sun", enrollments: 14 },
  ];

  // Activity Feed (Recent)
  const recentActivity = [
    ...enrollments.slice(0, 4).map((e) => {
      const student = users.find((u) => u.id === e.studentId);
      const cls = classes.find((c) => c.id === e.classId);
      return {
        time: e.enrolledAt,
        action: `Enrolled`,
        target: `${student?.name} → ${cls?.name}`,
        icon: UserPlus,
        color: "text-green-600",
      };
    }),
    ...classes.slice(0, 2).map((c) => ({
      time: c.createdAt,
      action: `New Class`,
      target: c.name,
      icon: BookOpen,
      color: "text-blue-600",
    })),
  ].slice(0, 6);

  // Key Metrics
  const avgClassSize =
    totalClasses > 0 ? Math.round(totalEnrollments / totalClasses) : 0;

  const mostEnrolledSubject = subjects.reduce(
    (max, subject) => {
      const count = enrollments.filter((e) => {
        const cls = classes.find((c) => c.id === e.classId);
        return cls?.subjectId === subject.id;
      }).length;
      return count > (max.count || 0) ? { ...subject, count } : max;
    },
    { count: 0 } as any,
  );

  return (
    <div className="max-w-7xl mx-auto space-y-10">
      <div>
        <h1 className="text-5xl font-semibold mb-2">Dashboard</h1>
        <p className="text-gray-500 text-xl">Welcome back, Admin</p>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-3xl p-8 shadow border border-gray-100">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-gray-500 text-sm">Total Users</p>
              <p className="text-4xl md:text-5xl font-semibold mt-3"><AnimatedCounter value={totalUsers} /></p>
            </div>
            <Users className="w-10 h-10 text-blue-600" />
          </div>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow border border-gray-100">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-gray-500 text-sm">Total Classes</p>
              <p className="text-4xl md:text-5xl font-semibold mt-3"><AnimatedCounter value={totalClasses} /></p>
            </div>
            <BookOpen className="w-10 h-10 text-emerald-600" />
          </div>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow border border-gray-100">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-gray-500 text-sm">Enrollments</p>
              <p className="text-4xl md:text-5xl font-semibold mt-3"><AnimatedCounter value={totalEnrollments} /></p>
            </div>
            <UserPlus className="w-10 h-10 text-purple-600" />
          </div>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow border border-gray-100">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-gray-500 text-sm">Departments</p>
              <p className="text-4xl md:text-5xl font-semibold mt-3"><AnimatedCounter value={totalDepartments} /></p>
            </div>
            <Building2 className="w-10 h-10 text-amber-600" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Enrollment Trends */}
        <div className="lg:col-span-8 bg-white rounded-3xl p-8 shadow">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold">Enrollment Trends</h3>
            <TrendingUp className="text-emerald-600" />
          </div>
          <ResponsiveContainer width="100%" height={320}>
            <LineChart data={enrollmentTrends}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Line
                type="natural"
                dataKey="enrollments"
                stroke="#3b82f6"
                strokeWidth={4}
                dot={{ fill: "#3b82f6", r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* User Distribution */}
        <div className="lg:col-span-4 bg-white rounded-3xl p-8 shadow">
          <h3 className="text-xl font-semibold mb-6">User Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={userDistribution}
                cx="50%"
                cy="50%"
                innerRadius={70}
                outerRadius={110}
                dataKey="value"
              >
                {userDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Classes by Department */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-8 shadow">
          <h3 className="text-xl font-semibold mb-6">Classes by Department</h3>
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={classesByDept}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#6366f1" radius={8} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Capacity Status */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-8 shadow">
          <h3 className="text-xl font-semibold mb-6">Capacity Status</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={capacityData}
                cx="50%"
                cy="50%"
                innerRadius={80}
                outerRadius={120}
                dataKey="value"
                label
              >
                {capacityData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex justify-center gap-8 mt-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
              <span>Available</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <span>Full</span>
            </div>
          </div>
        </div>
      </div>

      {/* Key Metrics & Activity Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 bg-white rounded-3xl p-8 shadow">
          <h3 className="text-xl font-semibold mb-6">Key Metrics</h3>
          <div className="space-y-8">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-500">Average Class Size</p>
                <p className="text-4xl font-semibold mt-1">{avgClassSize}</p>
              </div>
              <div className="text-5xl text-gray-200">👥</div>
            </div>

            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-500">Most Popular Subject</p>
                <p className="text-2xl font-semibold mt-1">
                  {mostEnrolledSubject.name || "N/A"}
                </p>
                <p className="text-sm text-emerald-600">
                  {mostEnrolledSubject.count} enrollments
                </p>
              </div>
            </div>

            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-500">Active Classes</p>
                <p className="text-4xl font-semibold mt-1">{activeClasses}</p>
              </div>
              <div className="text-emerald-600 font-medium">● Live Now</div>
            </div>
          </div>
        </div>

        {/* Activity Feed */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-8 shadow">
          <div className="flex items-center gap-3 mb-6">
            <Clock className="w-5 h-5" />
            <h3 className="text-xl font-semibold">Recent Activity</h3>
          </div>

          <div className="space-y-5">
            {recentActivity.length > 0 ? (
              recentActivity.map((activity, i) => {
                const Icon = activity.icon;
                return (
                  <div key={i} className="flex gap-4 items-start">
                    <div
                      className={`mt-1 w-8 h-8 rounded-2xl bg-gray-100 flex items-center justify-center ${activity.color}`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1">
                      <p>
                        <span className="font-medium">{activity.action}</span>{" "}
                        <span className="text-gray-600">{activity.target}</span>
                      </p>
                      <p className="text-xs text-gray-400 mt-1">
                        on {activity.time}
                      </p>
                    </div>
                  </div>
                );
              })
            ) : (
              <p className="text-gray-400 py-10 text-center">
                No recent activity
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
