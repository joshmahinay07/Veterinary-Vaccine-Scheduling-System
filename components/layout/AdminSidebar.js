"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

const NAV_ITEMS = {
  main: [
    { label: "Dashboard", href: "/admin/dashboard", icon: "📊", roles: ["admin", "vet", "receptionist"] },
  ],
  management: [
    { label: "Customers", href: "/admin/customers", icon: "👤", roles: ["admin", "receptionist"] },
    { label: "Pets", href: "/admin/pets", icon: "🐾", roles: ["admin", "receptionist"] },
    { label: "Vaccine Catalog", href: "/admin/vaccines", icon: "📦", roles: ["admin", "receptionist"] },
    { label: "Medical Records", href: "/admin/vaccinations", icon: "💉", roles: ["admin", "vet"] },
  ],
  scheduling: [
    { label: "Appointments", href: "/admin/appointments", icon: "📅", roles: ["admin", "receptionist", "vet"] },
    { label: "Vet Availability", href: "/admin/availability", icon: "🕐", roles: ["admin", "vet"] },
  ],
  system: [
    { label: "Reports", href: "/admin/reports", icon: "📈", roles: ["admin"] },
    { label: "Recycle Bin", href: "/admin/archive", icon: "♻️", roles: ["admin"] },
    { label: "Settings", href: "/admin/settings", icon: "⚙️", roles: ["admin"] },
  ],
};

export default function AdminSidebar({ role, userName, userEmail }) {
  const pathname = usePathname();
  const router = useRouter();
  const supabase = createClient();

  async function handleLogout() {
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  function renderSection(title, items) {
    const filtered = items.filter((item) => item.roles.includes(role));
    if (filtered.length === 0) return null;
    return (
      <div key={title} className="mb-6">
        <div className="px-4 mb-2 text-xs font-black uppercase tracking-widest text-slate-400">{title}</div>
        <div className="space-y-1">
          {filtered.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 mx-2 rounded-xl text-sm font-bold transition-all duration-200 ${
                  isActive 
                    ? "bg-primary text-white shadow-lg shadow-primary/20" 
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <span className="text-xl">{item.icon}</span>
                {item.label}
              </Link>
            )
          })}
        </div>
      </div>
    );
  }

  return (
    <aside className="w-72 bg-white border-r border-slate-200 flex flex-col h-full shadow-xl shadow-slate-200/20 z-50">
      <div className="h-24 flex items-center px-6 border-b border-slate-100 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-hover rounded-xl flex items-center justify-center text-white text-lg font-black shadow-md shadow-primary/30">🐾</div>
          <div>
            <div className="font-extrabold text-xl text-slate-900 tracking-tight leading-tight">VetSchedule</div>
            <div className="text-[10px] font-black text-primary uppercase tracking-[0.2em] leading-none mt-1">Admin Panel</div>
          </div>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto py-6">
        {renderSection("Overview", NAV_ITEMS.main)}
        {renderSection("Management", NAV_ITEMS.management)}
        {renderSection("Scheduling", NAV_ITEMS.scheduling)}
        {renderSection("System", NAV_ITEMS.system)}
      </nav>

      <div className="p-4 border-t border-slate-100 bg-slate-50/50 shrink-0">
        <div className="flex items-center gap-3 px-3 py-3 rounded-xl bg-white border border-slate-200 shadow-sm mb-3">
          <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center font-black text-lg border border-emerald-100">
            {userName.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-bold text-sm text-slate-900 truncate tracking-tight">{userName}</div>
            <div className="text-[10px] font-black uppercase text-slate-400 tracking-widest">{role}</div>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-danger hover:bg-danger-light hover:text-danger-hover transition-all duration-200 border border-transparent hover:border-danger/10"
        >
          <span className="text-xl">🚪</span>
          Sign Out
        </button>
      </div>
    </aside>
  );
}
