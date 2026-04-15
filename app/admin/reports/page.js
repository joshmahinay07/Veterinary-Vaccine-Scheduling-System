import { createClient } from "@/lib/supabase/server";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import SeedClinicHub from "@/components/dashboard/SeedClinicHub";

export default async function ReportsPage() {
  const supabase = await createClient();

  // 1. Fetch High-Level Stats (Active Census Only)
  const { count: customerCount } = await supabase.from('customers').select('*', { count: 'exact', head: true }).eq('is_active', true);
  const { count: petCount } = await supabase.from('pets').select('*', { count: 'exact', head: true }).eq('is_active', true);
  const { count: recordCount } = await supabase.from('vaccination_records').select('*', { count: 'exact', head: true });
  const { count: inStockCount } = await supabase.from('vaccines').select('*', { count: 'exact', head: true }).eq('is_active', true).eq('is_available', true);
  const { count: totalVacCount } = await supabase.from('vaccines').select('*', { count: 'exact', head: true }).eq('is_active', true);

  // 2. Fetch Detailed Audit Logs with relation security
  const { data: recentLogs } = await supabase
    .from('vaccination_records')
    .select('record_id, date_given, pets(name), vaccines(name), veterinarians(name)')
    .order('date_given', { ascending: false })
    .limit(8);

  // 3. Analytical Service Highlights (Top 5 Treatments)
  const { data: highlightsRaw } = await supabase.from('vaccination_records').select('vaccine_id, vaccines(name)').limit(100);
  const vStats = {};
  highlightsRaw?.forEach(v => {
      const name = v.vaccines?.name || 'Treatment';
      vStats[name] = (vStats[name] || 0) + 1;
  });
  const topServices = Object.entries(vStats)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5);

  const stockIntegrity = totalVacCount > 0 ? (inStockCount / totalVacCount) * 100 : 100;

  return (
    <div className="w-full pb-40 pt-20 lg:pt-8 px-6 lg:px-16 bg-transparent">
      {/* PROFESSIONAL INTEL HEADER */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-16">
        <div>
           <h1 className="text-4xl font-black text-text-main tracking-tighter">Clinic Intel & Reports 📊</h1>
           <p className="text-[13px] text-text-muted font-bold uppercase tracking-[0.25em] mt-3">High-precision analytical oversight of medical operations</p>
        </div>
        <div className="flex gap-6">
           <Button variant="ghost" className="border-2 border-theme-border px-8 h-14 rounded-2xl font-black text-[11px] uppercase tracking-widest text-text-muted">Export Medical CSV</Button>
           <Button className="shadow-2xl shadow-primary/20 h-14 px-10 rounded-2xl font-black text-[11px] uppercase tracking-widest">Generate PDF Intel 📄</Button>
        </div>
      </div>

      {/* METRIC GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 lg:p-10 mb-20">
          <div className="card p-5 lg:p-10 bg-card border border-theme-border shadow-[0_20px_50px_rgba(0,0,0,0.03)] rounded-[3rem] hover:shadow-2xl hover:shadow-primary/5 transition-all group overflow-hidden relative">
              <div className="text-4xl mb-6 grayscale group-hover:grayscale-0 transition-all duration-500">👥</div>
              <h2 className="text-5xl font-black text-text-main tracking-tighter">{customerCount || 0}</h2>
              <p className="text-[11px] font-black text-text-muted uppercase tracking-[0.2em] mt-3">Active Client Families</p>
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                 <div className="text-8xl">🏘️</div>
              </div>
          </div>
          <div className="card p-5 lg:p-10 bg-card border border-theme-border shadow-[0_20px_50px_rgba(0,0,0,0.03)] rounded-[3rem] hover:shadow-2xl hover:shadow-primary/5 transition-all group overflow-hidden relative">
              <div className="text-4xl mb-6 grayscale group-hover:grayscale-0 transition-all duration-500">🐾</div>
              <h2 className="text-5xl font-black text-text-main tracking-tighter">{petCount || 0}</h2>
              <p className="text-[11px] font-black text-text-muted uppercase tracking-[0.2em] mt-3">Patients Under Care</p>
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                 <div className="text-8xl">🐩</div>
              </div>
          </div>
          <div className={`card p-5 lg:p-10 bg-card border border-theme-border shadow-[0_20px_50px_rgba(0,0,0,0.03)] rounded-[3rem] hover:shadow-2xl hover:shadow-primary/5 transition-all group overflow-hidden relative ${recordCount === 0 ? 'bg-amber-50/20' : ''}`}>
              <div className="text-4xl mb-6 grayscale group-hover:grayscale-0 transition-all duration-500">💉</div>
              <h2 className="text-5xl font-black text-text-main tracking-tighter">{recordCount || 0}</h2>
              <p className="text-[11px] font-black text-text-muted uppercase tracking-[0.2em] mt-3">Successful Immunizations</p>
              {recordCount === 0 && (
                 <Link href="/admin/records" className="inline-block mt-4 text-[10px] font-black text-primary hover:underline uppercase tracking-widest">+ Log your first record</Link>
              )}
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                 <div className="text-8xl">🛡️</div>
              </div>
          </div>
          <div className="card p-5 lg:p-10 bg-card border border-theme-border shadow-[0_20px_50px_rgba(0,0,0,0.03)] rounded-[3rem] hover:shadow-2xl hover:shadow-primary/5 transition-all group overflow-hidden relative">
              <div className="text-4xl mb-6 grayscale group-hover:grayscale-0 transition-all duration-500">📦</div>
              <h2 className="text-5xl font-black text-text-main tracking-tighter">{Math.round(stockIntegrity)}%</h2>
              <p className="text-[11px] font-black text-text-muted uppercase tracking-[0.2em] mt-3">Stock Reliability Index</p>
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                 <div className="text-8xl">📊</div>
              </div>
          </div>
      </div>

      {/* ANALYTICAL DIVIDE */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:p-16">
          {/* SERVICE HIGHLIGHTS */}
          <div className="card bg-card p-6 lg:p-12 border border-theme-border shadow-[0_30px_90px_rgba(0,0,0,0.04)] rounded-[4rem]">
              <div className="flex items-center justify-between mb-12">
                 <h3 className="text-2xl font-black text-text-main tracking-tighter flex items-center gap-4">
                   <span className="w-10 h-10 bg-primary/10 text-primary rounded-xl flex items-center justify-center text-xl">🔥</span>
                   Service Highlights
                 </h3>
              </div>
              <div className="space-y-10">
                  {topServices.map(([name, count]) => (
                    <div key={name} className="group cursor-default">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                            <span className="text-sm font-black text-gray-700 group-hover:text-primary transition-colors">{name}</span>
                            <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest">{count} ADMINISTERED</span>
                        </div>
                        <div className="w-full bg-surface h-4 rounded-full overflow-hidden p-0.5 border border-theme-border">
                            <div 
                                className="bg-primary h-full rounded-full transition-all duration-1000 shadow-[0_0_15px_rgba(20,184,166,0.3)]" 
                                style={{ width: `${Math.min((count / (recordCount || 1)) * 100, 100)}%` }}
                             />
                        </div>
                    </div>
                  ))}
                  {topServices.length === 0 && (
                      <div className="py-24 text-center">
                          <div className="text-6xl mb-8 grayscale opacity-10">💉</div>
                          <p className="text-[12px] font-black text-gray-300 uppercase tracking-[0.3em]">Awaiting clinical logging</p>
                          <Link href="/admin/records" className="mt-4 btn btn-primary inline-flex">Activate Medical Census</Link>
                      </div>
                  )}
              </div>
          </div>

          {/* RECENT AUDIT LOGS */}
          <div className="card bg-card p-6 lg:p-12 border border-theme-border shadow-[0_30px_90px_rgba(0,0,0,0.04)] rounded-[4rem]">
              <div className="flex items-center justify-between mb-12">
                 <h3 className="text-2xl font-black text-text-main tracking-tighter flex items-center gap-4">
                   <span className="w-10 h-10 bg-surface-hover text-text-muted rounded-xl flex items-center justify-center text-xl">🛡️</span>
                   Medical Audit Logs
                 </h3>
              </div>
              <div className="space-y-6">
                  {!recentLogs || recentLogs.length === 0 ? (
                      <div className="py-24 text-center">
                          <div className="text-6xl mb-8 grayscale opacity-10">📜</div>
                          <p className="text-[12px] font-black text-gray-300 uppercase tracking-[0.3em]">System audit is clear</p>
                          <SeedClinicHub />
                      </div>
                  ) : (
                    recentLogs.map(log => (
                        <div key={log.record_id} className="flex items-center justify-between p-5 bg-surface/30 rounded-[2rem] border border-transparent hover:bg-card hover:border-theme-border hover:shadow-2xl hover:shadow-gray-200/50 transition-all group">
                            <div className="flex items-center gap-6">
                                <div className="w-12 h-12 bg-card rounded-2xl flex items-center justify-center text-xl shadow-sm group-hover:scale-110 transition-all">💉</div>
                                <div>
                                    <div className="text-[14px] font-black text-text-main group-hover:text-primary transition-colors">{log.vaccines?.name} given to {log.pets?.name}</div>
                                    <div className="text-[10px] font-black text-text-muted uppercase tracking-widest mt-1.5 opacity-60">ADMINISTERED BY DR. {log.veterinarians?.name || 'V-STAFF'}</div>
                                </div>
                            </div>
                            <div className="text-right">
                                <div className="text-[11px] font-black text-text-muted font-mono italic">{new Date(log.date_given).toLocaleDateString()}</div>
                                <Badge variant="active" className="text-[8px] mt-2 scale-90 px-3 tracking-[0.2em] border-none shadow-sm">SUCCESS</Badge>
                            </div>
                        </div>
                    ))
                  )}
              </div>
          </div>
      </div>
    </div>
  );
}
