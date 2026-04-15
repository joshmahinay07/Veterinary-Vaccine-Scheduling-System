import { createClient } from "@/lib/supabase/server";
import { Badge } from "@/components/ui/Badge";
import CustomerActions from "@/components/customers/CustomerActions";
import PetActions from "@/components/pets/PetActions";
import VaccineActions from "@/components/vaccines/VaccineActions";
import AvailabilityActions from "@/components/vets/AvailabilityActions";
import AppointmentActions from "@/components/appointments/AppointmentActions";

export default async function ArchiveCenter() {
  const supabase = await createClient();

  // Fetch all Tier-3 (Recycle Bin) items
  const { data: clients } = await supabase.from('customers').select('*').eq('is_deleted', true);
  const { data: pets } = await supabase.from('pets').select('*, customers(name)').eq('is_deleted', true);
  const { data: vaccines } = await supabase.from('vaccines').select('*').eq('is_deleted', true);
  const { data: vets } = await supabase.from('veterinarians').select('*').eq('is_deleted', true);
  const { data: appointments } = await supabase.from('appointments').select('*, pets(name, customers(name)), veterinarians(name, role)').eq('is_deleted', true);

  const SectionHeader = ({ title, icon, count }) => (
    <div className="flex items-center gap-3 border-l-4 border-danger pl-4 mb-8">
      <div className="text-2xl">{icon}</div>
      <h2 className="text-xl font-extrabold text-gray-800 tracking-tight flex items-center gap-3 uppercase tracking-widest text-[16px]">
        {title} <Badge variant="inactive" className="px-2 py-0.5 text-[10px] ml-2 bg-danger/10 text-danger border-none">{count || 0}</Badge>
      </h2>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto pb-20 px-8">
      <div className="mb-12">
        <h1 className="text-4xl font-extrabold text-text-main tracking-tight flex items-center gap-3">
          <span className="w-12 h-12 bg-surface-hover rounded-2xl flex items-center justify-center text-2xl">♻️</span>
          Recycle Bin
        </h1>
        <p className="text-text-muted font-medium mt-2">Clinical vault for records pending permanent deletion.</p>
      </div>

      <div className="space-y-24">
        {/* CLIENTS */}
        {clients?.length > 0 && (
          <div>
            <SectionHeader title="Clients" icon="👤" count={clients.length} />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {clients.map(c => (
                <div key={c.customer_id} className="card bg-surface/50 p-6 border-2 border-dashed border-theme-border rounded-2xl group transition-all hover:bg-card hover:border-danger/30">
                  <div className="font-extrabold text-text-muted">{c.name}</div>
                  <div className="mt-6 pt-4 border-t border-theme-border flex justify-end">
                    <CustomerActions id={c.customer_id} isDeleted={true} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PETS */}
        {pets?.length > 0 && (
          <div>
            <SectionHeader title="Patients" icon="🐾" count={pets.length} />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pets.map(p => (
                <div key={p.pet_id} className="card bg-surface/50 p-6 border-2 border-dashed border-theme-border rounded-2xl group transition-all hover:bg-card hover:border-danger/30">
                  <div className="font-extrabold text-text-muted">{p.name}</div>
                  <div className="text-[10px] text-gray-300 font-bold uppercase tracking-widest mt-1">Owner: {p.customers?.name}</div>
                  <div className="mt-6 pt-4 border-t border-theme-border flex justify-end">
                    <PetActions id={p.pet_id} isDeleted={true} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* APPOINTMENTS */}
        {appointments?.length > 0 && (
          <div>
            <SectionHeader title="Appointments" icon="🗓️" count={appointments.length} />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {appointments.map(a => (
                <div key={a.appointment_id} className="card bg-surface/50 p-6 border-2 border-dashed border-theme-border rounded-2xl group transition-all hover:bg-card hover:border-danger/30">
                  <div className="font-extrabold text-text-muted italic">{a.pets?.name} (Visit)</div>
                  <div className="text-[10px] text-gray-300 font-bold uppercase tracking-widest mt-1">
                      {new Date(a.appointment_date).toLocaleDateString()}
                  </div>
                  <div className="mt-6 pt-4 border-t border-theme-border flex justify-end">
                    <AppointmentActions id={a.appointment_id} isDeleted={true} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* VACCINES */}
        {vaccines?.length > 0 && (
          <div>
            <SectionHeader title="Pharmacy Inventory" icon="💊" count={vaccines.length} />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {vaccines.map(v => (
                <div key={v.vaccine_id} className="card bg-surface/50 p-6 border-2 border-dashed border-theme-border rounded-2xl group transition-all hover:bg-card hover:border-danger/30">
                  <div className="font-extrabold text-text-muted">{v.name}</div>
                  <div className="mt-6 pt-4 border-t border-theme-border flex justify-end">
                    <VaccineActions id={v.vaccine_id} isDeleted={true} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* VETERINARIANS */}
        {vets?.length > 0 && (
          <div>
            <SectionHeader title="Clinical Personnel" icon="🩺" count={vets.length} />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {vets.map(v => (
                <div key={v.veterinarian_id} className="card bg-surface/50 p-6 border-2 border-dashed border-theme-border rounded-2xl group transition-all hover:bg-card hover:border-danger/30">
                  <div className="font-extrabold text-text-muted">{v.name} &bull; {v.role}</div>
                  <div className="mt-6 pt-4 border-t border-theme-border flex justify-end">
                    <AvailabilityActions id={v.veterinarian_id} isDeleted={true} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* EMPTY STATE */}
        {!clients?.length && !pets?.length && !vaccines?.length && !vets?.length && !appointments?.length && (
          <div className="text-center py-40">
            <div className="text-6xl mb-6 grayscale opacity-10">♻️</div>
            <h3 className="text-2xl font-extrabold text-gray-300 tracking-tight">Recycle Bin is empty</h3>
            <p className="text-text-muted font-medium mt-2">Any clinical records you delete will appear here for 30 days before being erased.</p>
          </div>
        )}
      </div>
    </div>
  );
}
