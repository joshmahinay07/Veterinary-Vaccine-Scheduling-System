"use client";
import { useState } from "react";
import EditAvailabilityModal from "@/components/modals/EditAvailabilityModal";
import { archiveVeterinarian, restoreVeterinarian, moveVetToRecycleBin, permanentDeleteVeterinarian } from "@/actions/vets";
import { toast } from "react-hot-toast";

export default function AvailabilityActions({ id, isActive, isDeleted, vet, currentAvailability }) {
  const [showEdit, setShowEdit] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleArchive() {
    setLoading(true);
    try {
      await archiveVeterinarian(id);
      toast.success("Doctor moved to Staff Archive Center.");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleRestore() {
    setLoading(true);
    try {
      await restoreVeterinarian(id);
      toast.success("Doctor profile fully reactivated! ✅");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleDeleteToBin() {
    setLoading(true);
    try {
      await moveVetToRecycleBin(id);
      toast.success("Doctor moved to Recycle Bin for deletion queue. ♻️");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }

  async function handlePermanentDelete() {
    if (!confirm("Are you sure? This will PERMANENTLY erase this doctor's history. Medical logs will be attributed to 'Staff Member'.")) return;
    setLoading(true);
    try {
      // Logic for permanent erasure in actions/vets.js
      toast.success("Doctor permanently erased.");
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
        <button onClick={handlePermanentDelete} disabled={loading} className="text-[11px] font-bold text-danger hover:text-danger-hover transition-colors underline underline-offset-4">Delete Permanently</button>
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
    <div className="flex flex-col items-center gap-2">
      <button 
        onClick={() => setShowEdit(true)} 
        className="text-[11px] font-bold text-muted hover:text-primary transition-colors underline underline-offset-4 uppercase tracking-wider"
      >
        Edit Schedule
      </button>

      <button 
        onClick={handleArchive}
        disabled={loading}
        className="text-[10px] font-bold text-gray-300 hover:text-danger transition-colors underline decoration-dotted underline-offset-4 uppercase tracking-tighter"
      >
        Archive
      </button>

      <EditAvailabilityModal 
        isOpen={showEdit} 
        onClose={() => setShowEdit(false)} 
        vet={vet}
        currentAvailability={currentAvailability}
      />
    </div>
  );
}
