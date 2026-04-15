import { createClient } from "@/lib/supabase/server";

export default async function DashboardStats() {
  const supabase = await createClient();

  // Fetch critical clinical metrics
  const { count: patientCount } = await supabase.from('pets').select('*', { count: 'exact', head: true }).eq('is_active', true);
  const { count: aptCount } = await supabase.from('appointments').select('*', { count: 'exact', head: true }).eq('is_active', true).eq('status', 'Scheduled');
  const { count: staffCount } = await supabase.from('veterinarians').select('*', { count: 'exact', head: true }).eq('is_active', true);

  const stats = [
    { label: "Active Patients", value: patientCount || 0, icon: "🐾", trend: "Clinical Intake Active" },
    { label: "Pending Visits", value: aptCount || 0, icon: "🗓️", trend: "Oversight Queue Pending" },
    { label: "Med-Roster Count", value: staffCount || 0, icon: "👩‍⚕️", trend: "Professional Leads" }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:p-10">
      {stats.map((stat) => (
        <div key={stat.label} className="card bg-card p-5 lg:p-10 border border-theme-border shadow-[0_20px_50px_rgba(0,0,0,0.03)] rounded-[3rem] hover:shadow-2xl hover:shadow-primary/10 transition-all group overflow-hidden relative">
          <div className="flex items-center justify-between mb-6 relative z-10">
             <div className="text-4xl grayscale group-hover:grayscale-0 transition-all duration-500">{stat.icon}</div>
             <div className="text-[10px] font-black text-gray-300 uppercase tracking-widest">{stat.trend}</div>
          </div>
          <div className="relative z-10">
            <h2 className="text-5xl font-black text-text-main tracking-tighter group-hover:text-primary transition-colors">{stat.value}</h2>
            <p className="text-[11px] font-black text-text-muted uppercase tracking-[0.2em] mt-3">{stat.label}</p>
          </div>
          {/* ACCENT SHADOW TEXT */}
          <div className="absolute -bottom-6 -right-6 text-8xl opacity-[0.03] grayscale pointer-events-none group-hover:opacity-[0.06] transition-opacity">
            {stat.icon}
          </div>
        </div>
      ))}
    </div>
  );
}
