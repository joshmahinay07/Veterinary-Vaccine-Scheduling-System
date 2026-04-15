import { createClient } from "@/lib/supabase/server";
import { Badge } from "@/components/ui/Badge";
import CustomerActions from "@/components/customers/CustomerActions";
import CustomerAdminHeader from "@/components/customers/CustomerAdminHeader";

export default async function CustomersPage() {
  const supabase = await createClient();

  // Fetch only non-deleted items for this page
  const { data: activeCustomers } = await supabase.from('customers').select('*').eq('is_active', true).eq('is_deleted', false).order('name', { ascending: true });
  const { data: archivedCustomers } = await supabase.from('customers').select('*').eq('is_active', false).eq('is_deleted', false).order('name', { ascending: true });

  const customers = activeCustomers || [];

  return (
    <div className="w-full pb-40 pt-20 lg:pt-8 px-6 lg:px-16">
      <CustomerAdminHeader />

      <div className="table-container mb-12 bg-card shadow-sm rounded-xl border border-theme-border overflow-x-auto">
        <div className="px-6 py-4 bg-card border-b flex flex-col md:flex-row md:items-center justify-between gap-4">
           <h2 className="font-extrabold text-gray-800 flex items-center gap-2 text-lg">
             👥 Active Clients <Badge variant="active" className="text-[10px] px-2">{customers.length}</Badge>
           </h2>
           <div className="search-box max-w-xs relative">
              <input type="text" placeholder="Search customers..." className="search-input text-sm pr-10" />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-300">🔍</span>
           </div>
        </div>
        <table className="data-table w-full text-left">
          <thead className="bg-surface/50">
            <tr>
              <th className="px-6 py-3 text-[11px] font-bold uppercase text-text-muted tracking-wider">Client Name</th>
              <th className="px-6 py-3 text-[11px] font-bold uppercase text-text-muted tracking-wider">Email</th>
              <th className="px-6 py-3 text-[11px] font-bold uppercase text-text-muted tracking-wider">Phone</th>
              <th className="px-6 py-3 text-[11px] font-bold uppercase text-text-muted tracking-wider text-center">Status</th>
              <th className="px-6 py-3 text-[11px] font-bold uppercase text-text-muted tracking-wider">Registered</th>
              <th />
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {customers.map((customer) => (
              <tr key={customer.customer_id} className="hover:bg-surface/50 transition-colors">
                <td className="px-6 py-4">
                   <div className="font-extrabold text-text-main">{customer.name}</div>
                   <div className="text-[10px] text-text-muted uppercase tracking-tighter mt-1">Primary Owner</div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">{customer.email || '—'}</td>
                <td className="px-6 py-4 font-mono text-sm text-gray-700">{customer.phone}</td>
                <td className="px-6 py-4 text-center">
                  <Badge variant="active" className="text-[10px] font-extrabold px-3 py-1 uppercase">Active</Badge>
                </td>
                <td className="px-6 py-4 text-sm text-text-muted font-medium">
                  {new Date(customer.created_at).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
                </td>
                <td className="px-6 py-4 text-right">
                  <CustomerActions id={customer.customer_id} isActive={true} isDeleted={false} fullData={customer} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {archivedCustomers?.length > 0 && (
        <div className="table-container bg-card shadow-sm rounded-xl border border-theme-border overflow-x-auto grayscale-50 opacity-80">
          <div className="px-6 py-4 bg-surface/50 border-b">
             <h2 className="font-extrabold text-text-muted flex items-center gap-2 text-md">📂 Archived / Past Records <Badge variant="inactive" className="text-[10px] px-2">{archivedCustomers.length}</Badge></h2>
             <p className="text-[11px] text-text-muted mt-0.5">Records moved to Archive will not appear in the active clinic dashboard.</p>
          </div>
          <table className="data-table w-full text-left">
            <tbody>
              {archivedCustomers.map((customer) => (
                <tr key={customer.customer_id} className="border-b last:border-0 hover:bg-surface/30 transition-colors">
                  <td className="px-6 py-4 font-bold text-text-muted w-1/3">{customer.name}</td>
                  <td className="px-6 py-4 text-text-muted text-sm italic">{customer.email || 'No email attached'}</td>
                  <td className="px-6 py-4 text-right">
                    <CustomerActions id={customer.customer_id} isActive={false} isDeleted={false} fullData={customer} />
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
