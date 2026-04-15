import { createClient } from "@/lib/supabase/server";
import { Badge } from "@/components/ui/Badge";
import PetActions from "@/components/pets/PetActions";
import PetAdminHeader from "@/components/pets/PetAdminHeader";

export default async function PetsPage() {
  const supabase = await createClient();

  const { data: activePets } = await supabase.from('pets').select('*, customers(name, customer_id, email, phone)').eq('is_active', true).eq('is_deleted', false).order('name', { ascending: true });
  const { data: archivedPets } = await supabase.from('pets').select('*, customers(name, customer_id, email, phone)').eq('is_active', false).eq('is_deleted', false).order('name', { ascending: true });

  const pets = activePets || [];

  return (
    <div className="w-full pb-40 pt-20 lg:pt-8 px-6 lg:px-16">
      <PetAdminHeader />

      <div className="table-container mb-12 bg-card shadow-sm rounded-xl border border-theme-border overflow-x-auto">
        <div className="px-6 py-4 bg-card border-b flex flex-col md:flex-row md:items-center justify-between gap-4">
           <h2 className="font-extrabold text-gray-800 flex items-center gap-2 text-lg">
             🐾 Active Patients <Badge variant="active" className="text-[10px] px-2">{pets.length}</Badge>
           </h2>
           <div className="search-box max-w-xs relative">
              <input type="text" placeholder="Search patients..." className="search-input text-sm pr-10" />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-300">🔍</span>
           </div>
        </div>
        <table className="data-table w-full text-left">
          <thead className="bg-surface/50">
            <tr>
              <th className="px-6 py-3 text-[11px] font-bold uppercase text-text-muted tracking-wider">Patient Name</th>
              <th className="px-6 py-3 text-[11px] font-bold uppercase text-text-muted tracking-wider">Species / Breed</th>
              <th className="px-6 py-3 text-[11px] font-bold uppercase text-text-muted tracking-wider">Owner</th>
              <th className="px-6 py-3 text-[11px] font-bold uppercase text-text-muted tracking-wider text-center">Status</th>
              <th />
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {pets.map((pet) => (
              <tr key={pet.pet_id} className="hover:bg-surface/50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-4">
                       <div className="w-10 h-10 bg-primary-light text-primary rounded-xl flex items-center justify-center font-extrabold text-lg shadow-sm border border-primary-light/20">
                          {pet.name.charAt(0)}
                       </div>
                       <div>
                          <div className="font-extrabold text-text-main">{pet.name}</div>
                          <div className="text-[10px] text-text-muted uppercase tracking-tighter mt-1">Medical Record Open</div>
                       </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600 font-medium">{pet.species} <span className="text-[10px] bg-surface-hover px-1.5 py-0.5 rounded text-text-muted ml-1 uppercase">{pet.breed || 'Mixed'}</span></td>
                <td className="px-6 py-4 text-sm font-bold text-gray-700">{pet.customers?.name || 'Unassigned'}</td>
                <td className="px-6 py-4 text-center">
                  <Badge variant="active" className="text-[10px] font-extrabold px-3 py-1 uppercase">Active Patient</Badge>
                </td>
                <td className="px-6 py-4 text-right">
                  <PetActions id={pet.pet_id} isActive={true} isDeleted={false} fullData={pet} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {archivedPets?.length > 0 && (
        <div className="table-container bg-card shadow-sm rounded-xl border border-theme-border overflow-x-auto grayscale-50 opacity-80 border-dashed">
          <div className="px-6 py-4 bg-surface/50 border-b">
             <h2 className="font-extrabold text-text-muted flex items-center gap-2 text-md">📂 Archived Patients <Badge variant="inactive" className="text-[10px] px-2">{archivedPets.length}</Badge></h2>
          </div>
          <table className="data-table w-full text-left grayscale">
            <tbody>
              {archivedPets.map((pet) => (
                <tr key={pet.pet_id} className="border-b last:border-0 hover:bg-surface/30 transition-colors">
                  <td className="px-6 py-4 font-bold text-text-muted w-1/3 italic">{pet.name}</td>
                  <td className="px-6 py-4 text-text-muted text-sm italic">{pet.species}</td>
                  <td className="px-6 py-4 text-right">
                    <PetActions id={pet.pet_id} isActive={false} isDeleted={false} fullData={pet} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
