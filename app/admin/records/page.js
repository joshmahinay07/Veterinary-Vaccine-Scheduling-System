import { createClient } from "@/lib/supabase/server";
import { Badge } from "@/components/ui/Badge";
import RecordsAdminHeader from "@/components/records/RecordsAdminHeader";

export default async function RecordsPage() {
  const supabase = await createClient();

  // Fetch complete medical history with relations
  const { data: records, error } = await supabase
    .from('vaccination_records')
    .select(`
      record_id,
      date_given,
      next_due_date,
      notes,
      pets (name, pet_id),
      vaccines (name, vaccine_id),
      veterinarians (name, veterinarian_id)
    `)
    .order('date_given', { ascending: false });

  if (error) {
    console.error("Clinical Records Retrieval Error:", error);
  }

  return (
    <div className="max-w-7xl mx-auto pb-20 px-8">
      <RecordsAdminHeader />

      <div className="table-container bg-card shadow-sm border border-theme-border rounded-[2rem] overflow-x-auto">
        <table className="data-table w-full text-left">
          <thead className="bg-surface-hover">
            <tr>
              <th className="px-8 py-5 text-[11px] font-black uppercase text-text-muted tracking-[0.2em]">Patient / Pet</th>
              <th className="px-8 py-5 text-[11px] font-black uppercase text-text-muted tracking-[0.2em]">Treatments</th>
              <th className="px-8 py-5 text-[11px] font-black uppercase text-text-muted tracking-[0.2em]">Administration</th>
              <th className="px-8 py-5 text-[11px] font-black uppercase text-text-muted tracking-[0.2em]">Next Booster</th>
              <th className="px-8 py-5 text-[11px] font-black uppercase text-text-muted tracking-[0.2em] text-center">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50 bg-card">
            {!records || records.length === 0 ? (
              <tr>
                <td colSpan="5" className="px-8 py-32 text-center">
                    <div className="text-5xl mb-6 grayscale opacity-10">💉</div>
                    <div className="font-extrabold text-gray-300 text-2xl tracking-tight">Clinical repository empty</div>
                    <p className="text-text-muted font-medium mt-2 max-w-sm mx-auto text-sm italic">Immunization records and clinical consultations will securely appear here as they are logged.</p>
                </td>
              </tr>
            ) : (
              records.map((record) => {
                const today = new Date();
                const nextDue = new Date(record.next_due_date);
                const isOverdue = nextDue < today;
                
                return (
                  <tr key={record.record_id} className="hover:bg-surface/50 transition-all group">
                    <td className="px-8 py-6">
                       <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-surface-hover rounded-xl flex items-center justify-center text-lg group-hover:scale-110 group-hover:rotate-6 transition-all">🐾</div>
                          <div>
                            <div className="font-extrabold text-text-main text-[15px]">{record.pets?.name || 'Unknown Patient'}</div>
                            <div className="text-[10px] text-text-muted font-bold uppercase tracking-widest mt-0.5">Medical Census #{String(record.record_id).slice(0, 4)}</div>
                          </div>
                       </div>
                    </td>
                    <td className="px-8 py-6">
                        <div className="font-bold text-gray-700">{record.vaccines?.name || 'Visit Consultation'}</div>
                        <div className="text-[10px] text-text-muted font-bold mt-1 opacity-60 font-mono">{record.notes || 'Routine checkup'}</div>
                    </td>
                    <td className="px-8 py-6">
                       <div className="text-sm font-bold text-text-main mb-1">
                          {new Date(record.date_given).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                       </div>
                       <div className="text-[10px] text-text-muted font-extrabold uppercase tracking-widest flex items-center gap-1.5 underline decoration-primary/20">
                          <span className="text-[12px]">🩺</span> Dr. {record.veterinarians?.name || 'Clinical Staff'}
                       </div>
                    </td>
                    <td className="px-8 py-6">
                       <div className={`text-[13px] font-black tracking-tighter ${isOverdue ? 'text-danger' : 'text-primary'}`}>
                          {new Date(record.next_due_date).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}
                       </div>
                       {isOverdue && (
                          <div className="text-[9px] font-black text-danger uppercase tracking-[0.2em] mt-1 pulse opacity-70">
                             ⚠️ Critical: Past Due
                          </div>
                       )}
                    </td>
                    <td className="px-8 py-6 text-center">
                       <Badge variant={isOverdue ? "inactive" : "active"} className="text-[10px] font-black px-4 py-1.5 uppercase rounded-full border-none tracking-widest">
                          {isOverdue ? "Expired" : "Successful"}
                       </Badge>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
