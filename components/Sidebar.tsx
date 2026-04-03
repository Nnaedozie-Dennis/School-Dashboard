"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Building2,
  BookOpen,
  BookOpenCheck,
  UserPlus,
} from "lucide-react";

const nav = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Users", href: "/users", icon: Users },
  { name: "Departments", href: "/departments", icon: Building2 },
  { name: "Subjects", href: "/subjects", icon: BookOpen },
  { name: "Classes", href: "/classes", icon: BookOpenCheck },
  { name: "Enrollments", href: "/enrollments", icon: UserPlus },
];

export default function Sidebar() {
  const pathname = usePathname();
  return (
    <div className="w-72 bg-white border-r flex flex-col">
      <div className="p-6 border-b flex items-center gap-3">
        <div className="w-9 h-9 bg-blue-600 text-white rounded-2xl flex items-center justify-center font-bold text-3xl">
          C
        </div>
        <span className="text-3xl font-semibold tracking-tighter">
          Classroom
        </span>
      </div>
      <nav className="flex-1 px-3 py-6">
        {nav.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-6 py-4 rounded-3xl mb-1 text-sm font-medium transition-all ${
                active
                  ? "bg-blue-50 text-blue-700 shadow-inner"
                  : "hover:bg-gray-100 text-gray-700"
              }`}
            >
              <Icon className="w-5 h-5" />
              {item.name}
            </Link>
          );
        })}
      </nav>
      <div className="p-6 border-t">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600 font-bold">
            DA
          </div>
          <div>
            <p className="font-semibold">Demo Admin</p>
            <p className="text-xs text-gray-500">admin@demo.com</p>
          </div>
        </div>
      </div>
    </div>
  );
}
