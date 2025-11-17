import "./globals.css";
import Link from "next/link";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en"><body>
      <header className="border-b border-white/10">
        <nav className="mx-auto max-w-6xl flex items-center justify-between p-4">
          <div className="font-semibold text-lg">MediSight</div>
          <div className="space-x-4 text-sm">
            <Link href="/dashboard">Dashboard</Link>
            <Link href="/patients">Patients</Link>
          </div>
        </nav>
      </header>
      <main className="mx-auto max-w-6xl p-4">{children}</main>
    </body></html>
  );
}
