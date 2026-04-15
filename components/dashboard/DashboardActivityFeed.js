import { createClient } from "@/lib/supabase/server";

export default async function DashboardActivityFeed() {
  const supabase = await createClient();

  // Fetch the latest 5 vaccination records (Corrected naming: record_id)
  let activities = [];
  try {
    const { data } = await supabase
      .from('vaccination_records')
      .select(`
        record_id,
        created_at,
        pets(name),
        vaccines(name),
        veterinarians(name)
      `)
      .order('created_at', { ascending: false })
      .limit(5);
    activities = data || [];
  } catch (err) {
    console.error("Dashboard Feed Error:", err);
  }

  return (
    <div className="lg:col-span-1 card bg-card rounded-[2rem] border border-theme-border shadow-sm overflow-hidden flex flex-col">
      <div className="px-8 py-7 border-b bg-surface/30 flex justify-between items-center">
        <h3 className="font-extrabold text-gray-800 tracking-tight text-lg">Medical Log Feed</h3>
        <span className="text-[10px] font-black text-primary bg-primary-light/20 px-2 py-0.5 rounded-full uppercase tracking-widest">Real-time</span>
      </div>
      <div className="p-0 flex-grow">
        {activities.length === 0 ? (
          <div className="py-24 text-center">
            <div className="text-4xl mb-4 grayscale opacity-10">💉</div>
            <p className="text-text-muted font-extrabold text-[11px] uppercase tracking-widest">No recent immunizations</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-50">
            {activities.map((item) => (
              <div key={item.record_id} className="px-8 py-6 flex items-center gap-5 hover:bg-surface/50 transition-all group">
                <div className="w-11 h-11 bg-primary/5 text-primary rounded-xl flex items-center justify-center text-xl shrink-0 group-hover:scale-110 group-hover:rotate-6 transition-all border border-primary/10">💉</div>
                <div className="flex-1 overflow-hidden">
                  <div className="flex justify-between items-start">
                    <span className="font-extrabold text-text-main text-sm truncate">{item.pets?.name} &bull; {item.vaccines?.name}</span>
                    <span className="text-[10px] text-text-muted font-black font-mono tracking-tighter whitespace-nowrap ml-4">{new Date(item.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                  <div className="text-[10px] text-text-muted font-bold uppercase tracking-widest mt-1">Administered by {item.veterinarians?.name || 'Staff'}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
