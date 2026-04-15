import { createClient } from "@/lib/supabase/server";
import { Badge } from "@/components/ui/Badge";
import { redirect } from "next/navigation";
import CustomerHeader from "@/components/customer/CustomerHeader";
import { handleCustomerLogout } from "@/actions/auth";

/** 🐾 SPECIES INTELLIGENCE: World-class icon mapper (Polished) **/
function getPetIcon(breed = "") {
  const b = breed.toLowerCase();
  if (b.includes('dog') || b.includes('puppy') || b.includes('retriever') || b.includes('bully')) return '🐕';
  if (b.includes('cat') || b.includes('kitten') || b.includes('siamese') || b.includes('persian')) return '🐈';
  if (b.includes('bird') || b.includes('parrott') || b.includes('cockatoo')) return '🦜';
  if (b.includes('rabbit') || b.includes('bunny')) return '🐇';
  if (b.includes('fish')) return '🐠';
  if (b.includes('hamster') || b.includes('guinea')) return '🐹';
  return '🐾';
}

/** 🐾 PORTAL STABILIZATION: Universal PetOwner Oversight (Polished) **/
export default async function CustomerDashboard() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/customer/login");
  
  let { data: customerRecord } = await supabase
    .from('customers')
    .select('customer_id, name, email')
    .eq('user_id', user.id)
    .single();

  if (!customerRecord) {
     const { data: newRecord } = await supabase.from('customers').insert({
        user_id: user.id,
        name: user.user_metadata.full_name || user.email.split('@')[0],
        email: user.email,
        phone: '000-000-0000'
     }).select().single();
     customerRecord = newRecord;
     if (!customerRecord) return redirect("/admin/dashboard");
  }

  // 🩺 FETCH CENSUS (Pets, Appointments, Latest Records)
  const { data: pets } = await supabase
    .from('pets')
    .select('*')
    .eq('customer_id', customerRecord.customer_id)
    .eq('is_active', true)
    .order('created_at', { ascending: false });

  const petIds = pets?.map(p => p.pet_id) || [];
  let appointments = [];
  let medicalCensus = [];
  
  if (petIds.length > 0) {
    const { data: apts } = await supabase
      .from('appointments')
      .select('*, pets(name, breed), veterinarians(name, role)')
      .in('pet_id', petIds)
      .eq('is_active', true)
      .eq('is_deleted', false)
      .order('appointment_date', { ascending: true });
    appointments = apts || [];

    const { data: records } = await supabase
      .from('vaccination_records')
      .select('pet_id, date_administered, booster_date')
      .in('pet_id', petIds)
      .order('date_administered', { ascending: false });
    medicalCensus = records || [];
  }

  return (
    <div className="min-h-screen bg-surface/50 pb-20">
      <header className="bg-card/80 backdrop-blur-md border-b sticky top-0 z-50 shadow-sm transition-all duration-300">
        <div className="max-w-6xl mx-auto px-4 h-32 flex items-center justify-between">
          <div className="flex flex-col items-center gap-2 text-center py-4">
             <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-hover rounded-xl flex items-center justify-center text-white text-lg font-black shadow-lg shadow-primary/30 animate-clinical-pop">VC</div>
            <span className="font-black text-xl text-text-main tracking-tighter">VetCare<span className="text-primary font-bold">Portal</span></span>
          </div>
          <div className="flex items-center gap-6">
            <div className="hidden sm:flex flex-col items-end">
               <span className="text-xs font-bold text-text-muted uppercase tracking-widest leading-none mb-1">Authenticated</span>
               <span className="text-sm font-bold text-slate-700 leading-none">{customerRecord.name}</span>
            </div>
            <form action={handleCustomerLogout}>
              <button className="px-5 py-2 rounded-xl text-sm font-bold bg-danger-light text-danger border border-danger/10 hover:bg-danger hover:text-white transition-all duration-300 active:scale-95 shadow-sm">Logout</button>
            </form>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 pt-10">
        
        <CustomerHeader 
          customerName={customerRecord.name} 
          customerId={customerRecord.customer_id} 
          hasPets={pets && pets.length > 0} 
        />

        {/* 🐾 PET HEALTH PORTFOLIO */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {pets && pets.length > 0 && (
            pets.map((pet) => {
              const petRecords = medicalCensus.filter(r => r.pet_id === pet.pet_id);
              const lastCheckup = petRecords[0];
              const nextVaccine = petRecords.find(r => r.booster_date && new Date(r.booster_date) > new Date())?.booster_date;
              const petIcon = getPetIcon(pet.breed || pet.name);
              
              return (
                <div key={pet.pet_id} className="card bg-card p-7 group relative overflow-hidden ring-1 ring-slate-100 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_40px_80px_rgba(16,185,129,0.15)] cursor-pointer">
                   <div className="absolute -right-4 -top-4 opacity-5 text-8xl group-hover:rotate-12 transition-all duration-700 ease-out">{petIcon}</div>
                   <div className="flex justify-between items-start mb-6 relative z-10">
                     <div className="flex items-center gap-4">
                        <div className="text-4xl bg-surface p-4 rounded-2xl border border-theme-border group-hover:bg-card group-hover:border-primary/50 transition-all duration-300 shadow-inner group-hover:shadow-lg group-hover:scale-110 group-hover:-rotate-6">
                          {petIcon}
                        </div>
                        <div>
                          <h3 className="font-black text-text-main group-hover:text-primary transition-colors text-xl tracking-tight leading-tight">{pet.name}</h3>
                          <span className="text-xs font-black text-text-muted uppercase tracking-widest">{pet.breed}</span>
                        </div>
                     </div>
                     <Badge variant="success" className="bg-primary-light/50 text-primary border-primary/20 font-black tracking-widest px-3 py-1">ACTIVE</Badge>
                   </div>
                   
                   <div className="space-y-4">
                     <div className="flex justify-between items-center text-sm">
                        <span className="text-text-muted font-bold uppercase tracking-widest text-[10px]">Last Inspection</span>
                        <span className="font-black text-slate-700">
                          {lastCheckup ? new Date(lastCheckup.date_administered).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'NONE LOGGED'}
                        </span>
                     </div>
                     
                     <div className="flex justify-between items-center text-sm p-3 bg-primary-light/50 rounded-2xl border-2 border-dashed border-primary/10 group-hover:border-primary/20 transition-all">
                        <span className="text-primary font-black uppercase tracking-widest text-[10px] flex items-center gap-2">
                           <span className="scale-125">💉</span> NEXT VACCINE
                        </span>
                        <span className={`font-black tracking-tight ${nextVaccine ? 'text-primary' : 'text-text-muted'}`}>
                          {nextVaccine ? new Date(nextVaccine).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'TBD'}
                        </span>
                     </div>
                   </div>
                </div>
              );
            })
          )}
        </div>

        {/* 🗓️ CLINICAL GRID OVERSIGHT */}
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
           <div className="flex items-center justify-between mb-6 group cursor-default">
             <div className="flex items-center gap-3">
                <div className="h-8 w-1.5 bg-secondary rounded-full"></div>
                <h2 className="text-2xl font-black text-text-main tracking-tight">Clinical Schedule</h2>
             </div>
             <Badge variant="primary" className="bg-secondary-hover text-white font-black px-4 py-1.5 rounded-full shadow-lg shadow-secondary/20">{appointments.length} ACTIVE VISITS</Badge>
           </div>
           
           <div className="card bg-card p-0 overflow-hidden ring-1 ring-slate-100 border-0 shadow-xl shadow-black/10">
             {appointments.length === 0 ? (
               <div className="p-20 text-center">
                 <div className="text-6xl mb-6 animate-bounce">🗓️</div>
                 <h3 className="font-black text-text-main text-2xl mb-2 tracking-tight">Your medical queue is empty</h3>
                 <p className="text-text-muted max-w-sm mx-auto font-medium">Coordinate your first clinical encounter using the appointment engine above.</p>
               </div>
             ) : (
               <div className="overflow-x-auto">
                 <table className="w-full text-left">
                   <thead className="bg-surface/80 border-b border-theme-border">
                     <tr>
                       <th className="px-8 py-5 text-[10px] font-black text-text-muted uppercase tracking-[0.2em]">Medical Subject</th>
                       <th className="px-8 py-5 text-[10px] font-black text-text-muted uppercase tracking-[0.2em]">Primary Official</th>
                       <th className="px-8 py-5 text-[10px] font-black text-text-muted uppercase tracking-[0.2em]">Oversight Schedule</th>
                       <th className="px-8 py-5 text-[10px] font-black text-text-muted uppercase tracking-[0.2em]">Status Code</th>
                     </tr>
                   </thead>
                   <tbody className="divide-y divide-slate-100">
                     {appointments.map((appt) => (
                       <tr key={appt.appointment_id} className="hover:bg-primary-light/10 transition-all duration-300 group">
                         <td className="px-8 py-6">
                           <div className="flex items-center gap-4">
                              <span className="text-3xl grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-125">{getPetIcon(appt.pets?.breed)}</span>
                              <div>
                                <div className="font-black text-text-main leading-tight tracking-tight">{appt.pets?.name}</div>
                                <div className="text-[10px] font-black text-text-muted uppercase tracking-widest">{appt.pets?.breed}</div>
                              </div>
                           </div>
                         </td>
                         <td className="px-8 py-6">
                           <Badge variant="ghost" className="bg-surface-hover text-text-muted font-black px-3 py-1 ring-1 ring-slate-200">Dr. {appt.veterinarians?.name}</Badge>
                         </td>
                         <td className="px-8 py-6">
                           <div className="font-black text-text-main tracking-tight">{new Date(appt.appointment_date).toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' })}</div>
                           <div className="text-[10px] font-black text-secondary tracking-widest uppercase">{appt.appointment_time?.slice(0, 5)} HOURS</div>
                         </td>
                         <td className="px-8 py-6">
                           <Badge variant={appt.status === 'Done' ? 'success' : 'primary'} className={`font-black px-4 py-1.5 rounded-xl border ${appt.status === 'Done' ? 'bg-primary-light/50 text-primary border-primary/20' : 'bg-blue-50 text-blue-600 border-blue-100'}`}>{appt.status.toUpperCase()}</Badge>
                         </td>
                       </tr>
                     ))}
                   </tbody>
                 </table>
               </div>
             )}
           </div>
        </div>
      </main>
    </div>
  );
}
