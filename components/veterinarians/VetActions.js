"use client";
import { useState } from "react";
import { archiveVeterinarian, restoreVeterinarian, deleteVeterinarian } from "@/actions/veterinarians";
import { toast } from "react-hot-toast";

export default function VetActions({ id, isActive }) {
  const [loading, setLoading] = useState(false);

  async function toggleStatus() {
    setLoading(true);
    try {
      if (isActive) {
        await archiveVeterinarian(id);
        toast.success("Veterinarian archived.");
      } else {
        await restoreVeterinarian(id);
        toast.success("Veterinarian restored to active status!");
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete() {
    if (!confirm("Are you sure? This will PERMANENTLY delete this doctor's profile and staff records.")) return;
    setLoading(true);
    try {
      await deleteVeterinarian(id);
      toast.success("Staff record permanently erased.");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex justify-end gap-2">
      <button className="btn btn-ghost btn-sm" disabled={loading}>Edit Profile</button>
      {isActive ? (
        <button 
          className="btn btn-danger-link btn-sm" 
          onClick={toggleStatus}
          disabled={loading}
        >
          Archive
        </button>
      ) : (
        <>
          <button 
            className="btn btn-primary-link btn-sm" 
            onClick={toggleStatus}
            disabled={loading}
          >
            Restore
          </button>
          <button 
            className="btn btn-danger-link btn-sm" 
            onClick={handleDelete}
            disabled={loading}
          >
            Delete
          </button>
        </>
      )}
    </div>
  );
}
