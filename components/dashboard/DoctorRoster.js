"use client";
import { Badge } from "@/components/ui/Badge";

export default function DoctorRoster({ doctors }) {
  return (
    <div className="space-y-4 p-8">
      {!doctors || doctors.length === 0 ? (
        <div className="py-8 text-center text-gray-300 font-medium">No medical staff registered.</div>
      ) : (
        doctors.map((doctor) => {
          const isDoctor = doctor.role === 'Doctor';
          return (
            <div key={doctor.veterinarian_id} className="flex items-center justify-between p-4 bg-surface/50 rounded-2xl hover:bg-card hover:shadow-md transition-all group">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl shadow-sm ${isDoctor ? 'bg-primary-light/30 text-primary' : 'bg-surface-hover text-text-muted'}`}>
                  {isDoctor ? '🩺' : '📋'}
                </div>
                <div>
                   <div className="font-extrabold text-text-main group-hover:text-primary transition-colors text-sm">
                      {isDoctor ? 'Dr. ' : ''}{doctor.name}
                   </div>
                   <Badge variant={isDoctor ? "active" : "inactive"} className="text-[8px] font-extrabold uppercase px-2 py-0.5 mt-1 border-none tracking-widest opacity-70">
                      {doctor.role || 'Personnel'}
                   </Badge>
                </div>
              </div>
              <div className="text-[9px] font-bold text-text-muted uppercase tracking-widest flex items-center gap-2">
                 <span className="w-1.5 h-1.5 bg-green-500 rounded-full shadow-[0_0_8px_rgba(34,197,94,0.4)]" />
                 Active
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}
