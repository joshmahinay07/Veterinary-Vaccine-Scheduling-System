"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useState, useEffect } from "react";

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
  const [isOpen, setIsOpen] = useState(false);

  // Close sidebar on route change on mobile
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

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
        <div className="px-4 mb-2 text-xs font-black uppercase tracking-widest text-text-muted">{title}</div>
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
                    : "text-text-muted hover:bg-surface-hover hover:text-text-main"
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
    <>
      <div className="xl:hidden fixed top-0 left-0 right-0 h-32 bg-card/80 backdrop-blur-md border-b border-theme-border flex items-center justify-center px-6 z-[90]">
        <div className="flex flex-col items-center gap-2 text-center">
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-hover rounded-xl flex items-center justify-center text-white text-lg font-black shadow-md shadow-primary/30">🐾</div>
          <div>
            <div className="font-extrabold text-xl text-text-main tracking-tight leading-tight">VetCare</div>
            <div className="text-[10px] font-black text-primary uppercase tracking-[0.2em] leading-none mt-1">Admin Panel</div>
          </div>
        </div>
      </div>

      {/* Mobile Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="xl:hidden fixed top-5 right-6 z-[100] p-2.5 rounded-xl bg-card border border-theme-border text-text-main shadow-lg active:scale-95 transition-all"
        aria-label="Toggle Menu"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          {isOpen ? (
            <>
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </>
          ) : (
            <>
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="6" x2="20" y2="6" />
              <line x1="4" y1="18" x2="20" y2="18" />
            </>
          )}
        </svg>
      </button>

      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="xl:hidden fixed inset-0 bg-black/40 backdrop-blur-sm z-[99] animate-in fade-in"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside className={`fixed xl:static top-0 left-0 w-72 bg-card border-r border-theme-border flex flex-col h-full shadow-2xl xl:shadow-none shadow-black/10 z-[100] transform transition-transform duration-300 ease-in-out ${
        isOpen ? "translate-x-0" : "-translate-x-full xl:translate-x-0"
      }`}>
      <div className="h-32 flex flex-col items-center justify-center gap-2 border-b border-theme-border shrink-0 py-6">
        <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-hover rounded-xl flex items-center justify-center text-white text-lg font-black shadow-md shadow-primary/30">🐾</div>
        <div className="text-center">
          <div className="font-extrabold text-xl text-text-main tracking-tight leading-tight">VetCare</div>
          <div className="text-[10px] font-black text-primary uppercase tracking-[0.2em] leading-none mt-1">Admin Panel</div>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto py-6">
        {renderSection("Overview", NAV_ITEMS.main)}
        {renderSection("Management", NAV_ITEMS.management)}
        {renderSection("Scheduling", NAV_ITEMS.scheduling)}
        {renderSection("System", NAV_ITEMS.system)}
      </nav>

      <div className="p-4 border-t border-theme-border bg-surface/50 shrink-0">
        <div className="flex items-center gap-3 px-3 py-3 rounded-xl bg-card border border-theme-border shadow-sm mb-3">
          <div className="w-10 h-10 rounded-lg bg-primary-light/50 text-primary flex items-center justify-center font-black text-lg border border-primary/20">
            {userName.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-bold text-sm text-text-main truncate tracking-tight">{userName}</div>
            <div className="text-[10px] font-black uppercase text-text-muted tracking-widest">{role}</div>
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
    </>
  );
}
