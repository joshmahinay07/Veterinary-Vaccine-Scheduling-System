import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import AdminSidebar from "@/components/layout/AdminSidebar";

export default async function AdminLayout({ children }) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const role = user.user_metadata?.role || "receptionist";
  const name = user.user_metadata?.full_name || user.email?.split("@")[0] || "User";

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <AdminSidebar role={role} userName={name} userEmail={user.email} />
      <main className="flex-1 overflow-y-auto w-full relative pb-20">
        <div className="h-full min-h-screen">
          {children}
        </div>
      </main>
    </div>
  );
}
