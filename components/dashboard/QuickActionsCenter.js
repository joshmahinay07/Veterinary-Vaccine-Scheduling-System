"use client";
import { useState } from "react";
import Link from "next/link";
import BookAppointmentModal from "@/components/modals/BookAppointmentModal";
import RegisterCustomerModal from "@/components/modals/RegisterCustomerModal";
import AddVaccineLogModal from "@/components/modals/AddVaccineLogModal";

export default function QuickActionsCenter() {
  const [modal, setModal] = useState(null);

  const closeModal = () => setModal(null);

  return (
    <div className="card bg-card h-fit shadow-sm border border-theme-border">
      <div className="card-header border-b border-theme-border px-6 py-4">
        <h3 className="card-title font-bold text-text-main">Quick Actions Center</h3>
      </div>
      <div className="card-body p-6 flex flex-col gap-3">
        <button 
          onClick={() => setModal('appointment')}
          className="btn btn-primary w-full text-left flex items-center justify-between group"
        >
          <span className="flex items-center"><span className="mr-3 text-lg">📅</span> New Appointment</span>
          <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>
        </button>
        
        <button 
          onClick={() => setModal('customer')}
          className="btn btn-ghost w-full text-left flex items-center justify-between border border-theme-border hover:border-primary/20"
        >
          <span className="flex items-center"><span className="mr-3 text-lg">👤</span> Register Customer</span>
        </button>
        
        <button 
          onClick={() => setModal('vaccine')}
          className="btn btn-ghost w-full text-left flex items-center justify-between border border-theme-border hover:border-primary/20"
        >
          <span className="flex items-center"><span className="mr-3 text-lg">💉</span> Add Vaccine Log</span>
        </button>
        
        <div className="divider my-2" />
        
        <Link 
          href="/admin/archive"
          className="btn btn-ghost w-full text-left flex items-center text-muted font-normal hover:text-danger"
        >
          <span className="mr-3 text-lg opacity-60">♻️</span> Recycle Bin (Cleanup)
        </Link>
        
        <Link 
          href="/admin/settings"
          className="btn btn-ghost w-full text-left flex items-center text-muted font-normal hover:text-primary"
        >
          <span className="mr-3 text-lg opacity-60">⚙️</span> Clinic System Settings
        </Link>
      </div>

      <BookAppointmentModal isOpen={modal === 'appointment'} onClose={closeModal} />
      <RegisterCustomerModal isOpen={modal === 'customer'} onClose={closeModal} />
      <AddVaccineLogModal isOpen={modal === 'vaccine'} onClose={closeModal} />
    </div>
  );
}
