import { createClient } from "@/lib/supabase/server";
import { Badge } from "@/components/ui/Badge";
import AvailabilityAdminHeader from "@/components/vets/AvailabilityAdminHeader";
import AvailabilityActions from "@/components/vets/AvailabilityActions";

export default async function AvailabilityPage() {
  const supabase = await createClient();
  
  // Fetch active and archived doctors
  const { data: activeVets } = await supabase.from('veterinarians').select('*').eq('is_active', true).eq('is_deleted', false).order('name');
  const { data: archivedVets } = await supabase.from('veterinarians').select('*').eq('is_active', false).eq('is_deleted', false).order('name');
  const { data: availability } = await supabase.from('availability').select('*');

  const daysLabels = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  return (
    <div className="pb-20 px-8">
      <AvailabilityAdminHeader />

      <div className="card bg-card shadow-sm border border-theme-border rounded-3xl overflow-hidden mb-16">
        <div className="px-8 py-5 border-b bg-surface/30">
          <h2 className="font-extrabold text-gray-800 text-lg tracking-tight">Clinic Staffing Overview</h2>
          <p className="text-[11px] text-text-muted font-bold uppercase tracking-widest mt-1">Full shift mapping for active doctors and clinic staff</p>
        </div>
        <div className="card-body p-0">
          <div className="table-container overflow-x-auto">
            <table className="data-table w-full text-left border-collapse">
              <thead className="bg-surface/50">
                <tr>
                  <th className="px-6 py-6 text-[11px] font-bold uppercase text-text-muted tracking-wider sticky left-0 bg-surface/50 z-10 shadow-[2px_0_5px_rgba(0,0,0,0.02)]">Personnel</th>
                  {daysLabels.map(d => <th key={d} className="px-4 py-6 text-[11px] font-bold uppercase text-text-muted tracking-wider text-center border-l border-theme-border/50 tracking-widest">{d}</th>)}
                  <th className="px-6 py-6 text-[11px] font-bold uppercase text-text-muted tracking-wider text-center border-l border-theme-border/50 tracking-widest">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {!activeVets || activeVets.length === 0 ? (
                  <tr>
                    <td colSpan="9" className="px-6 py-24 text-center">
                       <div className="text-4xl mb-4 grayscale opacity-20">🩺</div>
                       <h3 className="text-xl font-extrabold text-gray-300 tracking-tight">No staff members registered</h3>
                       <p className="text-sm text-text-muted mt-2 font-medium">Add doctors and staff members to manage their weekly clinic shifts.</p>
                    </td>
                  </tr>
                ) : (
                  activeVets.map((vet) => {
                    const vetAvailability = availability?.filter(a => a.veterinarian_id === vet.veterinarian_id) || [];
                    const isDoctor = vet.role === 'Doctor';
                    
                    return (
                      <tr key={vet.veterinarian_id} className="hover:bg-surface/50 transition-colors group">
                        <td className="px-6 py-6 sticky left-0 bg-card group-hover:bg-surface/80 z-10 shadow-[2px_0_5px_rgba(0,0,0,0.02)] border-r">
                            <div className="flex items-center gap-3">
                                <span className={`w-8 h-8 rounded-xl flex items-center justify-center text-sm font-bold shadow-sm ${isDoctor ? 'bg-primary-light/30 text-primary' : 'bg-surface-hover text-text-muted'}`}>
                                    {isDoctor ? '🩺' : '📋'}
                                </span>
                                <div>
                                    <div className="font-extrabold text-text-main leading-tight group-hover:text-primary transition-colors">{vet.name}</div>
                                    <Badge variant={isDoctor ? "active" : "inactive"} className="text-[8px] font-extrabold uppercase px-2 py-0.5 mt-1 border-none tracking-widest">
                                        {vet.role || 'Member'}
                                    </Badge>
                                </div>
                            </div>
                        </td>
                        {[0,1,2,3,4,5,6].map(day => {
                          const shift = vetAvailability.find(a => a.day_of_week === day);
                          return (
                            <td key={day} className="px-4 py-6 text-center border-l border-gray-50/50 min-w-[120px]">
                              {shift?.is_available ? (
                                <div className="inline-block px-3 py-1.5 bg-card border border-theme-border rounded-xl shadow-sm group-hover:border-primary-light transition-all">
                                  <div className="text-[11px] font-extrabold text-gray-700 leading-tight">{shift.start_time.slice(0, 5)} - {shift.end_time.slice(0, 5)}</div>
                                  <div className="text-[9px] font-bold text-text-muted mt-0.5 uppercase tracking-tighter">Cap: {shift.daily_cap}</div>
                                </div>
                              ) : (
                                <span className="text-[9px] font-bold text-gray-200 uppercase tracking-widest">Off-Shift</span>
                              )}
                            </td>
                          );
                        })}
                        <td className="px-6 py-6 text-center border-l border-gray-50">
                           <AvailabilityActions id={vet.veterinarian_id} isActive={true} isDeleted={false} vet={vet} currentAvailability={vetAvailability} />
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
    </div>
  );
}
