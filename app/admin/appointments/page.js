import { createClient } from "@/lib/supabase/server";
import { Badge } from "@/components/ui/Badge";
import AppointmentAdminHeader from "@/components/appointments/AppointmentAdminHeader";
import AppointmentStatusActions from "@/components/appointments/AppointmentStatusActions";
import AppointmentActions from "@/components/appointments/AppointmentActions";

export default async function AppointmentsPage() {
  const supabase = await createClient();

  // Fetch active and archived appointments with full professional relations
  const { data: activeApts } = await supabase
    .from('appointments')
    .select(`
      appointment_id, appointment_date, appointment_time, status, notes, pet_id, veterinarian_id,
      pets (name, pet_id, customers(name, customer_id)),
      veterinarians (name, role, veterinarian_id)
    `)
    .eq('is_active', true)
    .eq('is_deleted', false)
    .order('appointment_date', { ascending: true });

  const { data: archivedApts } = await supabase
    .from('appointments')
    .select(`
      appointment_id, appointment_date, appointment_time, status, notes, pet_id, veterinarian_id,
      pets (name, pet_id, customers(name, customer_id)),
      veterinarians (name, role, veterinarian_id)
    `)
    .eq('is_active', false)
    .eq('is_deleted', false)
    .order('appointment_date', { ascending: false });

  return (
    <div className="w-full pb-40 pt-20 lg:pt-8 px-6 lg:px-16 bg-transparent">
      <AppointmentAdminHeader />

      <div className="card bg-card shadow-[0_30px_90px_rgba(0,0,0,0.06)] border border-theme-border rounded-[3rem] overflow-visible mb-24 relative">
        <div className="px-6 lg:px-12 py-6 lg:py-10 border-b bg-surface-hover rounded-t-[3rem] flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <div className="w-14 h-14 bg-primary text-white rounded-2xl flex items-center justify-center text-3xl shadow-lg shadow-primary/20">🗓️</div>
            <div>
               <h2 className="font-extrabold text-text-main text-2xl tracking-tight">Clinical Census Schedule</h2>
               <p className="text-[12px] text-text-muted font-black uppercase tracking-[0.25em] mt-2">Active oversight of confirmed patient visits and professional consultations</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
             <Badge variant="active" className="px-5 py-2 text-[11px] font-black tracking-widest border-none">LIVE CENSUS: {activeApts?.length || 0}</Badge>
          </div>
        </div>
        
        <div className="card-body p-0 overflow-x-auto">
          <div className="table-container overflow-x-auto">
            <table className="data-table w-full text-left border-collapse">
              <thead className="bg-surface-hover">
                <tr>
                  <th className="px-6 lg:px-12 py-4 lg:py-7 text-[12px] font-black uppercase text-text-muted tracking-[0.3em] border-b border-gray-50">Timeline Slot</th>
                  <th className="px-6 lg:px-12 py-4 lg:py-7 text-[12px] font-black uppercase text-text-muted tracking-[0.3em] border-b border-gray-50">Patient Identity (🐾)</th>
                  <th className="px-6 lg:px-12 py-4 lg:py-7 text-[12px] font-black uppercase text-text-muted tracking-[0.3em] border-b border-gray-50 text-center">Clinical Lead</th>
                  <th className="px-6 lg:px-12 py-4 lg:py-7 text-[12px] font-black uppercase text-text-muted tracking-[0.3em] border-b border-gray-50 text-center">Status Hub</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 bg-card">
                {!activeApts || activeApts.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="px-6 lg:px-12 py-24 lg:py-64 text-center">
                       <div className="text-8xl mb-10 grayscale opacity-10">🗓️</div>
                       <h3 className="text-4xl font-black tracking-tighter text-gray-300">Queue is Clear</h3>
                       <p className="text-sm mt-5 font-bold uppercase tracking-widest text-text-muted max-w-sm mx-auto leading-relaxed">System census detects zero active patient appointments in the current clinical timeline.</p>
                    </td>
                  </tr>
                ) : (
                    activeApts.map((apt) => {
                    const dateParts = apt.appointment_date?.split('-') || [2026, 1, 1];
                    const dateObj = new Date(dateParts[0], dateParts[1]-1, dateParts[2]);
                    const isOverdue = dateObj < new Date() && apt.status === 'Scheduled';
                    
                    return (
                      <tr key={apt.appointment_id} className="hover:bg-primary-light/[0.04] transition-all group duration-500">
                        <td className="px-6 lg:px-12 py-6 lg:py-10 min-w-[240px]">
                           <div className={`font-black text-xl tracking-tighter ${isOverdue ? 'text-danger' : 'text-text-main group-hover:text-primary transition-all'}`}>
                              {dateObj.toLocaleDateString(undefined, { weekday: 'long' })}
                           </div>
                           <div className="flex items-center gap-3 mt-3">
                              <span className="text-[13px] font-black text-text-muted uppercase tracking-[0.15em] font-mono whitespace-nowrap">
                                 🕒 {apt.appointment_time?.slice(0, 5) || 'ON CALL'}
                              </span>
                              <div className="h-px flex-1 bg-surface-hover/50" />
                              <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest">{dateObj.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
                           </div>
                        </td>
                        <td className="px-6 lg:px-12 py-6 lg:py-10">
                            <div className="flex items-start gap-4 lg:gap-6">
                                <div className="relative pt-2">
                                  <span className={`w-4 h-4 rounded-full flex items-center justify-center transition-all group-hover:scale-125 ${isOverdue ? 'bg-danger shadow-[0_0_20px_rgba(239,68,68,0.6)]' : 'bg-primary shadow-[0_0_20px_rgba(20,184,166,0.5)]'}`}>
                                    <div className="w-1.5 h-1.5 bg-card rounded-full opacity-60" />
                                  </span>
                                  {isOverdue && <div className="absolute inset-0 bg-danger/30 rounded-full animate-ping" />}
                                </div>
                                <div className="flex-1">
                                    <div className="font-black text-text-main text-2xl tracking-tighter mb-2 group-hover:text-primary transition-colors">
                                       {apt.pets?.name || 'Administrative Intake'}
                                    </div>
                                    <div className="flex items-center gap-3">
                                       <span className="text-[11px] font-black text-text-muted uppercase tracking-[0.25em] flex items-center gap-2">
                                          👤 Client: <span className="text-gray-600 underline decoration-primary/20">{apt.pets?.customers?.name || 'NOT SPECIFIED'}</span>
                                       </span>
                                       <div className="w-1 h-1 bg-gray-200 rounded-full" />
                                       <span className="text-[10px] font-black text-primary/50 tracking-widest italic">V-CENSUS #{String(apt.appointment_id).slice(0, 4)}</span>
                                    </div>
                                </div>
                            </div>
                        </td>
                        <td className="px-6 lg:px-12 py-6 lg:py-10 text-center">
                            <div className="text-[16px] font-black text-gray-700 tracking-tight mb-1.5">
                               {apt.veterinarians?.role === 'Doctor' ? 'Dr. ' : ''}{apt.veterinarians?.name || 'Clinic Lead'}
                            </div>
                            <div className="inline-block text-[10px] font-black text-text-main bg-surface-hover px-3 py-1 rounded-lg uppercase tracking-widest group-hover:bg-primary group-hover:text-white border border-theme-border transition-colors">
                               {apt.veterinarians?.role || 'Clinician'}
                            </div>
                        </td>
                        <td className="px-6 lg:px-12 py-6 lg:py-10">
                           <div className="flex flex-col lg:flex-row items-center justify-center gap-4 lg:gap-6 lg:p-12">
                               <AppointmentActions id={apt.appointment_id} isActive={true} isDeleted={false} appointmentData={apt} />
                               <div className="hidden lg:block w-px h-14 bg-surface-hover" />
                               <div className="min-w-[140px] flex justify-center">
                                  <AppointmentStatusActions id={apt.appointment_id} status={apt.status || 'Scheduled'} />
                                </div>
                           </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* ARCHIVE FOOTER HUB */}
      {archivedApts?.length > 0 && (
          <div className="mx-auto max-w-full px-4 overflow-visible">
            <div className="flex items-center gap-5 border-l-[10px] border-primary/10 pl-8 mb-12">
               <h2 className="text-2xl font-black text-gray-300 tracking-tight uppercase tracking-widest flex items-center gap-4">
                  Clinical History Portal
                  <span className="text-[12px] font-black bg-surface text-text-muted px-4 py-1 rounded-xl border border-theme-border">ARCHIVE_CENSUS: {archivedApts.length}</span>
               </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-5 lg:p-10">
                {archivedApts.map((a) => (
                    <div key={a.appointment_id} className="card bg-surface/30 p-5 lg:p-10 border border-theme-border flex flex-col justify-between h-full rounded-[3rem] group transition-all hover:bg-card hover:shadow-2xl hover:shadow-primary/5 hover:-translate-y-2">
                        <div className="flex flex-col gap-6">
                            <div className="flex justify-between items-start">
                               <div className="w-10 h-10 bg-surface-hover rounded-2xl flex items-center justify-center grayscale group-hover:grayscale-0 transition-all">📂</div>
                               <Badge variant="inactive" className="text-[9px] font-black uppercase px-2 py-1 border-none bg-surface text-gray-300">LOGGED</Badge>
                            </div>
                            <div>
                                <h4 className="font-black text-text-muted text-lg tracking-tighter group-hover:text-text-main transition-colors uppercase">{a.pets?.name}</h4>
                                <p className="text-[11px] text-gray-300 font-black uppercase tracking-widest mt-2">{new Date(a.appointment_date).toLocaleDateString()}</p>
                            </div>
                        </div>
                        <div className="mt-12 pt-8 border-t border-gray-50">
                            <AppointmentActions id={a.appointment_id} isActive={false} isDeleted={false} appointmentData={a} />
                        </div>
                    </div>
                ))}
            </div>
          </div>
      )}
    </div>
  );
}
