// "use client";
// import { Search, X } from "lucide-react";
// import { useRouter, useSearchParams } from "next/navigation";
// import { useState, useEffect } from "react";
// import { createClient } from "@/lib/supabase/client";

// export default function Header() {
//   const router = useRouter();
//   const supabase = createClient();
//   const searchParams = useSearchParams();
//   const [query, setQuery] = useState(searchParams.get("q") || "");
//   const [isFocused, setIsFocused] = useState(false);

//   const handleSearch = (e: React.FormEvent) => {
//     e.preventDefault();
//     if (query.trim()) {
//       router.push(`/search?q=${encodeURIComponent(query.trim())}`);
//     }
//   };

//   useEffect(() => {
//     supabase.auth.getSession().then(({ data: { session } }) => {
//       if (!session) router.push("/login");
//     });
//   }, []);

//   return (
//     <header className="h-16 bg-white border-b px-8 flex items-center justify-between">
//       <form onSubmit={handleSearch} className="relative w-96">
//         <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
//         <input
//           type="text"
//           value={query}
//           onChange={(e) => setQuery(e.target.value)}
//           onFocus={() => setIsFocused(true)}
//           placeholder="Search users, classes, subjects, departments..."
//           className="w-full bg-gray-100 border-0 focus:ring-2 focus:ring-blue-200 rounded-3xl py-3 pl-11 text-sm placeholder:text-gray-400"
//         />
//         {query && (
//           <button
//             type="button"
//             onClick={() => setQuery("")}
//             className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
//           >
//             <X className="w-4 h-4" />
//           </button>
//         )}
//       </form>

//       <div className="flex items-center gap-6 text-sm text-gray-500">
//         <span>April 03, 2026</span>
//       </div>
//     </header>
//   );
// }

"use client";
import { Search, X, LogOut } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";

export default function Header() {
  const router = useRouter();
  const supabase = createClient();
  const searchParams = useSearchParams();

  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [user, setUser] = useState<any>(null);
  const [date, setDate] = useState("");

  useEffect(() => {
    const today = new Date();
    const options: {year: "numeric"; month: "long"; day: "numeric"} = {
      year: "numeric",
      month: "long",
      day: "numeric",
    };
    const formattedDate = today.toLocaleDateString(undefined, options);
    setDate(formattedDate);

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        router.push("/login");
      } else {
        setUser(session.user);
      }
    });
  }, [router]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/login");
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <header className="h-16 bg-white border-b px-8 flex items-center justify-between">
      <form onSubmit={handleSearch} className="relative w-96">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search users, classes, subjects, departments..."
          className="w-full bg-gray-100 border-0 focus:ring-2 focus:ring-blue-200 rounded-3xl py-3 pl-11 text-sm placeholder:text-gray-400"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </form>

      <div className="flex items-center gap-6">
        <span className="text-sm text-gray-500">{date}</span>

        {user && (
          <div className="flex items-center gap-4">
            <div className="text-right text-sm">
              <p className="font-medium">
                {user.user_metadata?.name || "User"}
              </p>
              <p className="text-xs text-gray-500 capitalize">
                {user.user_metadata?.role}
              </p>
            </div>
            <button
              onClick={handleLogout}
              className="text-red-600 hover:text-red-700 transition"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    </header>
  );
}