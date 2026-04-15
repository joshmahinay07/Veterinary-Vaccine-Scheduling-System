"use client";
import { useState } from "react";
import BookAppointmentModal from "@/components/modals/BookAppointmentModal"; 
import { archiveAppointment, moveAppointmentToRecycleBin, restoreAppointment, permanentDeleteAppointment } from "@/actions/appointments";
import { toast } from "react-hot-toast";

export default function AppointmentActions({ id, isActive, isDeleted, appointmentData }) {
  const [showEdit, setShowEdit] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleArchive() {
    setLoading(true);
    try {
      await archiveAppointment(id);
      toast.success("Visit moved to archive. 📂");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleRestore() {
    setLoading(true);
    try {
      await restoreAppointment(id);
      toast.success("Visit restored! ✅");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleDeleteToBin() {
    setLoading(true);
    try {
      await moveAppointmentToRecycleBin(id);
      toast.success("Moved to Recycle Bin. ♻️");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }

  // Tier 3: Recycle Bin
  if (isDeleted) {
    return (
      <div className="flex justify-end gap-6 items-center px-4">
        <button onClick={handleRestore} disabled={loading} className="text-[11px] font-bold text-primary hover:text-primary-hover transition-colors underline underline-offset-4">Restore</button>
      </div>
    );
  }

  // Tier 2: Archive Center
  if (!isActive) {
    return (
      <div className="flex justify-end gap-6 items-center px-4">
        <button onClick={handleRestore} disabled={loading} className="text-[11px] font-bold text-primary hover:text-primary-hover transition-colors underline underline-offset-4">Restore</button>
        <button onClick={handleDeleteToBin} disabled={loading} className="text-[11px] font-bold text-danger hover:text-danger-hover transition-colors underline underline-offset-4">Delete</button>
      </div>
    );
  }

  // Tier 1: Active
  return (
    <div className="flex items-center gap-6">
      <button 
        onClick={() => setShowEdit(true)} 
        className="text-[11px] font-extrabold text-gray-800 hover:text-primary transition-all underline underline-offset-4 uppercase tracking-wider"
      >
        Edit Visit
      </button>

      <button 
        onClick={handleArchive}
        disabled={loading}
        className="text-[10px] font-extrabold text-text-muted hover:text-danger transition-all underline decoration-dashed underline-offset-4 uppercase tracking-tighter"
      >
        Archive
      </button>

      <BookAppointmentModal 
        isOpen={showEdit} 
        onClose={() => setShowEdit(false)} 
        appointment={{ ...appointmentData, appointment_id: id }}
        isAdmin={true}
      />
    </div>
  );
}
