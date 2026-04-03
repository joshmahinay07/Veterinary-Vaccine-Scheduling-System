"use client";
import { useState } from "react";
import { archivePet, restorePet, movePetToRecycleBin, permanentDeletePet } from "@/actions/pets";
import { toast } from "react-hot-toast";
import PetFormModal from "@/components/modals/PetFormModal";

export default function PetActions({ id, isActive, isDeleted, fullData }) {
  const [loading, setLoading] = useState(false);
  const [showEdit, setShowEdit] = useState(false);

  async function handleArchive() {
    setLoading(true);
    try {
      await archivePet(id);
      toast.success("Pet moved to Archive (Not Active). 📂");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleRestore() {
    setLoading(true);
    try {
      await restorePet(id);
      toast.success("Patient fully restored to active list! ✅");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete() {
    setLoading(true);
    try {
      await movePetToRecycleBin(id);
      toast.success("Pet moved to Recycle Bin. ♻️");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }

  async function handlePermanentDelete() {
    if (!confirm("Are you sure? This will PERMANENTLY erase this pet and all medical history from the database.")) return;
    setLoading(true);
    try {
      await permanentDeletePet(id);
      toast.success("Pet permanently erased.");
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
        <button onClick={handleDelete} disabled={loading} className="text-[11px] font-bold text-danger hover:text-danger-hover transition-colors underline underline-offset-4">Delete</button>
      </div>
    );
  }

  // Tier 1: Active
  return (
    <div className="flex justify-end items-center gap-4">
      <button 
        onClick={() => setShowEdit(true)} 
        className="text-[11px] font-bold text-muted hover:text-primary transition-colors underline decoration-dotted underline-offset-4"
        disabled={loading}
      >
        Edit
      </button>
      <button 
        className="text-[11px] font-bold text-muted hover:text-primary transition-colors underline decoration-dotted underline-offset-4"
        onClick={handleArchive}
        disabled={loading}
      >
        Archive
      </button>

      <PetFormModal 
        isOpen={showEdit} 
        onClose={() => setShowEdit(false)} 
        pet={{ ...fullData, pet_id: id }} 
      />
    </div>
  );
}
