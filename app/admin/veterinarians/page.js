import { createClient } from "@/lib/supabase/server";
import { Badge } from "@/components/ui/Badge";
import VetActions from "@/components/veterinarians/VetActions";
import { Button } from "@/components/ui/Button";

export default async function VeterinariansPage() {
  const supabase = await createClient();
  const { data: vets, error } = await supabase
    .from('veterinarians')
    .select('*')
    .order('is_active', { ascending: false })
    .order('name', { ascending: true });

  return (
    <div className="w-full pb-40 pt-20 lg:pt-8 px-6 lg:px-16">
      <div className="page-header">
        <div className="page-header-left">
          <h1>Clinic Veterinarians</h1>
          <p>Manage the clinic's medical staff profiles and contact information.</p>
        </div>
        <Button>Register New Vet</Button>
      </div>

      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Doctor Name</th>
              <th>Specialization</th>
              <th>Email / Phone</th>
              <th>Status</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {!vets || vets.length === 0 ? (
              <tr>
                <td colSpan="5" className="px-6 py-12 text-center text-muted italic">No veterinarians registered in the team yet.</td>
              </tr>
            ) : (
              vets.map((vet) => (
                <tr key={vet.veterinarian_id}>
                  <td>
                    <div className="flex items-center gap-3">
                         <div className="w-10 h-10 bg-primary-light rounded-full flex items-center justify-center font-bold text-primary">
                            {vet.name.charAt(0)}
                         </div>
                         <div className="font-bold">Dr. {vet.name}</div>
                    </div>
                  </td>
                  <td>{vet.specialization || 'General Vet'}</td>
                  <td>
                    <div className="text-sm">{vet.email}</div>
                    <div className="text-muted text-xs">{vet.phone}</div>
                  </td>
                  <td>
                    <Badge variant={vet.is_active ? 'active' : 'inactive'}>
                      {vet.is_active ? 'Active' : 'Archived'}
                    </Badge>
                  </td>
                  <td className="text-right">
                    <VetActions id={vet.veterinarian_id} isActive={vet.is_active} />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
