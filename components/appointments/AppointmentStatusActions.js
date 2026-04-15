"use client";
import { useState } from "react";
import { updateAppointmentStatus } from "@/actions/appointments";
import { toast } from "react-hot-toast";

export default function AppointmentStatusActions({ id, status }) {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const statuses = [
    { label: 'Scheduled', icon: '🔵', color: 'bg-blue-50 text-blue-600 border-blue-200 hover:bg-blue-100 shadow-sm' },
    { label: 'On Going', icon: '🟢', color: 'bg-teal-50 text-teal-700 border-teal-200 hover:bg-teal-100 shadow-sm' },
    { label: 'Done', icon: '⚪', color: 'bg-surface text-text-muted border-theme-border hover:bg-surface-hover' },
    { label: 'Cancelled', icon: '🔴', color: 'bg-red-50 text-red-500 border-red-100 hover:bg-red-100' }
  ];

  const currentStatus = statuses.find(s => s.label === status) || statuses[0];

  async function handleStatusChange(newStatus) {
    if (newStatus === status) return setIsOpen(false);
    setLoading(true);
    setIsOpen(false);
    try {
      await updateAppointmentStatus(id, newStatus);
      toast.success(`Visit moved to ${newStatus}! ✅`);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative inline-block text-left" style={{ zIndex: isOpen ? 1000 : 10 }}>
      {/* TRIGGER BADGE */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        disabled={loading}
        className={`px-4 py-2 rounded-full border text-[10px] font-black uppercase tracking-[0.15em] flex items-center gap-3 transition-all ${currentStatus.color} ${loading ? 'opacity-50' : 'hover:scale-105 active:scale-95'}`}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-current opacity-70" />
        <span>{currentStatus.label}</span>
        <span className="text-[8px] opacity-30 mt-0.5">▼</span>
      </button>

      {/* DROPDOWN OVERLAY */}
      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-[10000] bg-black/0" 
            onClick={() => setIsOpen(false)} 
          />
          <div 
            className="absolute right-0 top-full mt-3 w-56 bg-card rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] border border-theme-border p-2 z-[10001] animate-in fade-in slide-in-from-top-4 duration-300 origin-top-right"
          >
             <div className="text-[10px] font-black text-gray-300 px-4 py-3 uppercase tracking-[0.2em] mb-1">Clinic Progress Hub</div>
             <div className="space-y-1">
               {statuses.map((s) => (
                  <button
                    key={s.label}
                    onClick={() => handleStatusChange(s.label)}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl text-[12px] font-extrabold transition-all group ${s.label === status ? 'bg-primary-light/10 text-primary' : 'text-text-muted hover:bg-surface'}`}
                  >
                    <span className="flex items-center gap-4">
                      <span className="text-sm group-hover:scale-125 transition-transform">{s.icon}</span>
                      {s.label}
                    </span>
                    {s.label === status && (
                      <div className="w-5 h-5 bg-primary text-white rounded-full flex items-center justify-center text-[10px] shadow-sm">✓</div>
                    )}
                  </button>
               ))}
             </div>
          </div>
        </>
      )}
    </div>
  );
}
