"use client";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import BookAppointmentModal from "@/components/modals/BookAppointmentModal";

export default function AppointmentAdminHeader() {
  const [showAdd, setShowAdd] = useState(false);

  return (
    <div className="page-header mb-8 bg-card p-5 lg:p-10 rounded-2xl shadow-sm border border-theme-border flex flex-col lg:flex-row lg:items-center justify-between gap-6">
      <div className="page-header-left">
        <h1 className="text-3xl font-extrabold text-text-main tracking-tight flex items-center gap-3">
          <span className="text-primary bg-primary-light/30 w-12 h-12 rounded-2xl flex items-center justify-center text-2xl">🗓️</span>
          Appointments
        </h1>
        <p className="text-text-muted font-medium text-sm mt-1 ml-15">Full schedule of clinic visits and consultations.</p>
      </div>
      <div className="flex gap-4">
        <Button 
          onClick={() => setShowAdd(true)} 
          className="btn btn-primary shadow-lg shadow-primary/20 flex items-center gap-2 group transition-all h-12 px-8 font-bold"
        >
          <span className="text-lg group-hover:scale-125 transition-transform duration-300">🗓️</span>
          Book Visit
        </Button>
      </div>

      <BookAppointmentModal 
        isOpen={showAdd} 
        onClose={() => setShowAdd(false)} 
        isAdmin={true}
      />
    </div>
  );
}
