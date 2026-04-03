"use client";
import { useState } from "react";
import { toggleVaccineStatus, archiveVaccine, restoreVaccine, moveVaccineToRecycleBin, permanentDeleteVaccine } from "@/actions/vaccines";
import { toast } from "react-hot-toast";
import VaccineFormModal from "@/components/modals/VaccineFormModal";

export default function VaccineActions({ id, isAvailable: initialAvailable, isActive, isDeleted, fullData }) {
  const [loading, setLoading] = useState(false);
  const [isAvailable, setIsAvailable] = useState(initialAvailable);
  const [showEdit, setShowEdit] = useState(false);

  async function handleToggleStatus() {
    setLoading(true);
    const newStatus = !isAvailable;
    setIsAvailable(newStatus);
    try {
      await toggleVaccineStatus(id, isAvailable);
      toast.success(newStatus ? "Marked as Available!" : "Marked as Out of Stock");
    } catch (error) {
       toast.error(error.message);
       setIsAvailable(!newStatus); 
    } finally {
      setLoading(false);
    }
  }

  async function handleArchive() {
    setLoading(true);
    try {
      await archiveVaccine(id);
      toast.success("Medicine moved to Archive Center.");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleRestore() {
    setLoading(true);
    try {
      await restoreVaccine(id);
      toast.success("Medicine fully restored to inventory! ✅");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleDeleteToBin() {
    setLoading(true);
    try {
      await moveVaccineToRecycleBin(id);
      toast.success("Medicine moved to Recycle Bin. ♻️");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }

  async function handlePermanentDelete() {
    if (!confirm("Are you sure? This will PERMANENTLY erase this medicine and its history from the pharmacy database.")) return;
    setLoading(true);
    try {
      await permanentDeleteVaccine(id);
      toast.success("Medicine permanently erased.");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }

  // Tier 3: Recycle Bin
  if (isDeleted) {
    return (
      <div className="flex justify-end gap-6 items-center px-4 mt-4">
        <button onClick={handleRestore} disabled={loading} className="text-[11px] font-bold text-primary hover:text-primary-hover transition-colors underline underline-offset-4 uppercase">Restore</button>
        <button onClick={handlePermanentDelete} disabled={loading} className="text-[11px] font-bold text-danger hover:text-danger-hover transition-colors underline underline-offset-4 uppercase">Delete Permanently</button>
      </div>
    );
  }

  // Tier 2: Archive Center
  if (!isActive) {
    return (
      <div className="flex justify-end gap-6 items-center px-4 mt-4">
        <button onClick={handleRestore} disabled={loading} className="text-[11px] font-bold text-primary hover:text-primary-hover transition-colors underline underline-offset-4 uppercase">Restore</button>
        <button onClick={handleDeleteToBin} disabled={loading} className="text-[11px] font-bold text-danger hover:text-danger-hover transition-colors underline underline-offset-4 uppercase">Delete</button>
      </div>
    );
  }

  // Tier 1: Active
  return (
    <div className="flex flex-col gap-2 mt-4 pt-4 border-t">
       <button 
          onClick={handleToggleStatus}
          disabled={loading}
          className={`btn btn-sm w-full font-extrabold transition-all duration-300 transform active:scale-95 ${isAvailable ? 'btn-danger-link border-red-100 !text-red-500 hover:bg-red-50' : 'btn-primary-link border-primary/20 !text-primary hover:bg-primary/5'}`}
       >
          {isAvailable ? '📦 Mark Not Available' : '✅ Mark Available'}
       </button>
       
       <div className="flex justify-between items-center px-1">
          <button 
            onClick={() => setShowEdit(true)} 
            className="text-[10px] uppercase font-bold text-muted hover:text-primary transition-colors underline decoration-dotted underline-offset-4"
          >
            Edit Info
          </button>
          <button onClick={handleArchive} disabled={loading} className="text-[10px] uppercase font-bold text-muted hover:text-danger transition-colors underline decoration-dotted underline-offset-4 tracking-wider">
             Archive
          </button>
       </div>

       <VaccineFormModal 
          isOpen={showEdit} 
          onClose={() => setShowEdit(false)} 
          vaccine={{ ...fullData, vaccine_id: id }} 
       />
    </div>
  );
}
