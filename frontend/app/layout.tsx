// app/layout.tsx
import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "MediSight",
  description: "Clinical risk prediction and analytics",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-slate-50">
        {children}
      </body>
    </html>
  );
}



// // app/(app)/layout.tsx
// "use client";

// import Link from "next/link";
// import { useAuth } from "@/lib/auth";

// export default function AppLayout({ children }: { children: React.ReactNode }) {
//   const me = useAuth((s) => s.me);
//   const logout = useAuth((s) => s.logout);

//   return (
//     <div className="min-h-screen bg-slate-950 text-slate-50">
//       <header className="border-b border-white/10 flex items-center justify-between px-6 py-3">
//         <div className="flex items-baseline gap-2">
//           <span className="font-semibold text-lg">MediSight</span>
//           <span className="text-xs text-slate-400">/ {me?.role ?? "Guest"}</span>
//         </div>
//         <nav className="flex gap-4 text-sm">
//           {me?.role && (me.role === "DOCTOR" || me.role === "ADMIN") && (
//             <Link href="/patients" className="hover:underline">
//               Patients
//             </Link>
//           )}
//           {me?.role && (me.role === "ANALYST" || me.role === "ADMIN") && (
//             <Link href="/analytics" className="hover:underline">
//               Analytics
//             </Link>
//           )}
//           {me?.role === "ADMIN" && (
//             <Link href="/admin/users" className="hover:underline">
//               Users
//             </Link>
//           )}
//         </nav>
//         <div className="text-xs flex items-center gap-3">
//           {me && <span>{me.username}</span>}
//           <button
//             onClick={() => {
//               logout();
//               window.location.href = "/login";
//             }}
//             className="px-3 py-1 rounded bg-white text-black text-xs"
//           >
//             Logout
//           </button>
//         </div>
//       </header>
//       <main className="p-6">{children}</main>
//     </div>
//   );
// }
