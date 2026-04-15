import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export default async function SettingsPage() {
  const supabase = await createClient();

  return (
    <div className="max-w-4xl">
      <div className="page-header">
        <div className="page-header-left">
          <h1>Clinic System Settings</h1>
          <p>Manage your clinic identity, operating hours, and system-wide defaults.</p>
        </div>
        <Button>Save All Changes</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
        
        {/* Clinic Info */}
        <div className="card bg-card p-6 shadow-sm border">
           <h3 className="text-lg font-bold mb-4 flex items-center gap-2">🏥 Clinic Identity</h3>
           <div className="flex flex-col gap-4">
              <Input label="Clinic Name" placeholder="e.g. Happy Paws Veterinary Clinic" defaultValue="VetCare" />
              <Input label="Contact Email" placeholder="clinic@example.com" />
              <Input label="Phone Number" placeholder="+1 (555) 000-0000" />
              <div className="form-group">
                <label className="form-label">Full Address</label>
                <textarea className="form-textarea" rows="3" placeholder="123 Vet Street, Pet City..." />
              </div>
           </div>
        </div>

        {/* Operating Hours */}
        <div className="card bg-card p-6 shadow-sm border h-fit">
           <h3 className="text-lg font-bold mb-4 flex items-center gap-2">🕐 Operating & Scheduling</h3>
           <div className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4">
                 <Input label="Open Time" type="time" defaultValue="08:00" />
                 <Input label="Close Time" type="time" defaultValue="18:00" />
              </div>
              <div className="form-group">
                <label className="form-label">Default Appt. Duration</label>
                <select className="form-select" defaultValue="30 Minutes">
                    <option>15 Minutes</option>
                    <option>30 Minutes</option>
                    <option>45 Minutes</option>
                    <option>60 Minutes</option>
                </select>
              </div>
              <div className="flex items-center gap-3 mt-2 p-3 bg-primary-light/30 rounded-xl border border-primary/10">
                 <div className="text-xl">📅</div>
                 <div>
                    <span className="block font-bold text-xs text-primary uppercase">Auto-Confirm</span>
                    <span className="text-xs text-gray-600">Instantly confirm all online bookings.</span>
                 </div>
                 <input type="checkbox" className="ml-auto" defaultChecked />
              </div>
           </div>
        </div>

        {/* Notification Defaults */}
        <div className="card bg-card p-6 shadow-sm border border-l-4 border-l-info">
           <h3 className="text-lg font-bold mb-4 flex items-center gap-2">📧 Notification Defaults</h3>
           <p className="text-xs text-muted mb-4">Set up when owners receive automatic vaccine reminders.</p>
           <div className="flex flex-col gap-3">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-surface p-3 rounded-lg">
                 <span className="text-sm font-medium">Email Reminders</span>
                 <span className="text-xs font-bold text-success bg-success-light px-2 py-1 rounded">Enabled</span>
              </div>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-surface p-3 rounded-lg">
                 <span className="text-sm font-medium">30-Day Lead Time</span>
                 <input type="checkbox" defaultChecked />
              </div>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-surface p-3 rounded-lg">
                 <span className="text-sm font-medium">SMS Notifications (Add-on)</span>
                 <span className="text-xs font-bold text-text-muted bg-surface-hover px-2 py-1 rounded">Upgrade</span>
              </div>
           </div>
        </div>

        {/* Security & Backup */}
        <div className="card bg-surface p-6 border-2 border-dashed flex flex-col items-center justify-center text-center">
            <div className="text-3xl mb-2">🛡️</div>
            <h3 className="font-bold">Security & Data</h3>
            <p className="text-xs text-muted mb-4">Export clinic data or manage global permissions.</p>
            <Button variant="ghost" className="w-full">Export to Excel</Button>
        </div>

      </div>
    </div>
  );
}
