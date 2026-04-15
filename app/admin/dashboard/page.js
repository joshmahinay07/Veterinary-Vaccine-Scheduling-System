import { createClient } from "@/lib/supabase/server";
import { Badge } from "@/components/ui/Badge";
import DashboardStats from "@/components/dashboard/DashboardStats";
import DashboardActivityFeed from "@/components/dashboard/DashboardActivityFeed";
import QuickActionsCenter from "@/components/dashboard/QuickActionsCenter";
import Link from "next/link";
import DeepSystemSeed from "@/components/dashboard/DeepSystemSeed";

export default async function AdminDashboard() {
  const supabase = await createClient();

  // 1. Fetch Professional Roster with Live Census
  const { data: vets } = await supabase
    .from('veterinarians')
    .select(`
      veterinarian_id, name, role, specialization, 
      appointments(count)
    `)
    .eq('is_active', true)
    .eq('is_deleted', false);

  // Filter for today's appointment counts specifically
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="w-full pb-40 pt-20 lg:pt-8 px-6 xl:px-16 bg-transparent">
      {/* DASHBOARD HEADER */}
      <div className="flex flex-col xl:flex-row lg:items-start xl:items-center justify-between gap-10 mb-16">
        <div>
           <h1 className="text-3xl xl:text-4xl font-black text-text-main tracking-tighter">Clinical Command Center 🚀</h1>
           <p className="text-[11px] xl:text-[13px] text-text-muted font-bold uppercase tracking-[0.25em] mt-3">Total oversight of active patient census and medical staffing</p>
        </div>
        <div className="w-full xl:w-96">
           <QuickActionsCenter />
        </div>
      </div>

      <DashboardStats />

      {/* COMMAND GRID */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 lg:p-16 mt-20">
        
        {/* CENTER COLUMN: ROSTER OVERSIGHT */}
        <div className="xl:col-span-2 space-y-16">
            <div className="card bg-card p-6 lg:p-12 border border-theme-border shadow-[0_30px_90px_rgba(0,0,0,0.06)] rounded-[4rem]">
                <div className="flex items-center justify-between mb-12">
                   <h3 className="text-2xl font-black text-text-main tracking-tighter flex items-center gap-4">
                     <span className="w-10 h-10 bg-primary/10 text-primary rounded-xl flex items-center justify-center text-xl">🩺</span>
                     Daily Professional Roster
                   </h3>
                   <Link href="/admin/veterinarians" className="text-[11px] font-black text-primary uppercase tracking-widest hover:underline">Manage Staff Personnel</Link>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:p-10">
                    {!vets || vets.length === 0 ? (
                        <div className="md:col-span-2 py-10">
                             <DeepSystemSeed />
                        </div>
                    ) : (
                        vets.map(vet => (
                            <div key={vet.veterinarian_id} className="p-8 bg-surface/30 rounded-[3rem] border border-transparent hover:bg-card hover:shadow-2xl hover:border-theme-border transition-all group overflow-hidden relative">
                                <div className="flex items-center gap-6 relative z-10">
                                    <div className="w-16 h-16 bg-card rounded-2xl flex items-center justify-center text-3xl shadow-sm group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">🧑‍⚕️</div>
                                    <div>
                                        <div className="text-lg font-black text-text-main group-hover:text-primary transition-colors">{vet.name}</div>
                                        <div className="text-[10px] font-black text-text-muted uppercase tracking-widest mt-2 opacity-60">{vet.specialization || 'Clinical Generalist'}</div>
                                    </div>
                                </div>
                                <div className="mt-10 flex items-center justify-between relative z-10">
                                    <Badge variant="active" className="text-[9px] px-4 py-1.5 border-none tracking-widest font-black uppercase">AVAILABLE</Badge>
                                    <div className="text-[10px] font-black text-gray-300 uppercase tracking-widest">
                                       <span className="text-text-main">{vet.appointments?.[0]?.count || 0}</span> VISITS TODAY
                                    </div>
                                </div>
                                {/* ACCENT DECOR */}
                                <div className="absolute -bottom-10 -right-10 text-[120px] opacity-[0.02] group-hover:opacity-[0.04] transition-opacity pointer-events-none grayscale">🩺</div>
                            </div>
                        ))
                    )}
                </div>
            </div>

            {/* QUICK CENSUS FEED */}
            <div className="card bg-card p-6 lg:p-12 border border-theme-border shadow-[0_30px_90px_rgba(0,0,0,0.06)] rounded-[4rem]">
                 <div className="flex items-center justify-between mb-12">
                   <h3 className="text-2xl font-black text-text-main tracking-tighter flex items-center gap-4">
                     <span className="w-10 h-10 bg-amber-50 text-amber-500 rounded-xl flex items-center justify-center text-xl">📜</span>
                     Clinical Medical Logs
                   </h3>
                </div>
                <DashboardActivityFeed />
            </div>
        </div>

        {/* RIGHT COLUMN: ANALYTICS & INSIGHTS */}
        <div className="space-y-16">
            <div className="card bg-card p-6 lg:p-12 border border-theme-border shadow-2xl shadow-black/5 rounded-[4rem] text-text-main hover:border-primary/20">
                <h3 className="text-xl font-black tracking-tighter mb-10 flex items-center gap-4 text-text-main">
                    <span className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-xl">🎯</span>
                    Clinical Goals
                </h3>
                <div className="space-y-10">
                    <div>
                        <div className="flex justify-between text-[11px] font-black tracking-widest text-text-muted uppercase mb-4">
                            <span>Vaccine Census</span>
                            <span className="text-text-main">85% Complete</span>
                        </div>
                        <div className="h-2 bg-surface-hover rounded-full overflow-hidden">
                            <div className="bg-primary h-full rounded-full" style={{ width: '85%' }} />
                        </div>
                    </div>
                </div>
            </div>
        </div>

      </div>
    </div>
  );
}
