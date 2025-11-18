// app/page.tsx
import { redirect } from "next/navigation";

export default function HomePage() {
  // Always land on the login screen
  redirect("/login");
}


// import { redirect } from "next/navigation";

// export default function Home() {
//   // naive redirect: if tokens exist → /dashboard
//   if (typeof window !== "undefined") {
//     const raw = localStorage.getItem("tokens");
//     if (raw) redirect("/dashboard");
//   }
//   redirect("/login");
// }

