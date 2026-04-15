"use client";
import { useState } from "react";

export default function MiniCalendar({ appointments }) {
  const [currentDate, setCurrentDate] = useState(new Date());
  
  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();
  
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  
  const daysLabels = [
    { id: 'sun', label: 'S' },
    { id: 'mon', label: 'M' },
    { id: 'tue', label: 'T' },
    { id: 'wed', label: 'W' },
    { id: 'thu', label: 'T' },
    { id: 'fri', label: 'F' },
    { id: 'sat', label: 'S' }
  ];
  const monthName = currentDate.toLocaleString('default', { month: 'long' });

  // Map appointments to days
  const appointmentDays = appointments?.map(a => {
      const d = new Date(a.appointment_date);
      if (d.getMonth() === currentMonth && d.getFullYear() === currentYear) {
          return d.getDate();
      }
      return null;
  }).filter(Boolean) || [];

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-10">
        <h3 className="font-extrabold text-gray-800 tracking-tight text-lg">{monthName} <span className="text-text-muted font-bold ml-1">{currentYear}</span></h3>
        <div className="flex gap-2">
            <button 
                onClick={() => setCurrentDate(new Date(currentYear, currentMonth - 1, 1))}
                className="w-9 h-9 bg-surface border border-theme-border rounded-xl flex items-center justify-center text-text-muted hover:bg-card hover:shadow-xl transition-all font-bold hover:text-primary"
            >
              ←
            </button>
            <button 
                onClick={() => setCurrentDate(new Date(currentYear, currentMonth + 1, 1))}
                className="w-9 h-9 bg-surface border border-theme-border rounded-xl flex items-center justify-center text-text-muted hover:bg-card hover:shadow-xl transition-all font-bold hover:text-primary"
            >
              →
            </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-3 mb-6">
        {daysLabels.map((day) => (
          <div key={day.id} className="text-center text-[10px] font-extrabold text-text-muted uppercase tracking-widest">{day.label}</div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-y-3 gap-x-3">
        {Array.from({ length: firstDayOfMonth }).map((_, i) => (
          <div key={`empty-${i}`} className="h-10" />
        ))}
        {Array.from({ length: daysInMonth }).map((_, i) => {
          const day = i + 1;
          const hasAppointment = appointmentDays.includes(day);
          const isToday = day === new Date().getDate() && currentMonth === new Date().getMonth() && currentYear === new Date().getFullYear();

          return (
            <div key={`day-${day}`} className="h-10 flex flex-col items-center justify-center relative cursor-help group">
              {isToday && <div className="absolute inset-0 bg-primary/5 rounded-xl border border-primary-light/40" />}
              <span className={`text-xs font-extrabold z-10 transition-colors ${isToday ? 'text-primary' : 'text-text-muted group-hover:text-primary'}`}>
                {day}
              </span>
              {hasAppointment && (
                <div className="absolute bottom-1 w-1.5 h-1.5 bg-primary rounded-full shadow-[0_0_8px_rgba(20,184,166,0.8)] animate-pulse" />
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-14 pt-8 border-t border-theme-border flex items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-primary rounded-full shadow-[0_0_8px_rgba(20,184,166,0.6)]" />
            <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest">Consultation</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-primary/5 border border-primary-light/40 rounded-md" />
            <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest">Current</span>
          </div>
      </div>
    </div>
  );
}
