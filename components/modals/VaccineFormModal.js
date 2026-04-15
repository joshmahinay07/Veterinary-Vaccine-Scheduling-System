"use client";
import { useState, useEffect } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { createVaccine, updateVaccine } from "@/actions/vaccines";
import { toast } from "react-hot-toast";

export default function VaccineFormModal({ isOpen, onClose, vaccine = null }) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    interval_days: 365,
    is_available: true,
    is_active: true
  });

  useEffect(() => {
    if (vaccine) {
      setFormData({
        name: vaccine.name || "",
        description: vaccine.description || "",
        interval_days: vaccine.interval_days || 365,
        is_available: vaccine.is_available ?? true,
        is_active: vaccine.is_active ?? true
      });
    } else {
      setFormData({
        name: "",
        description: "",
        interval_days: 365,
        is_available: true,
        is_active: true
      });
    }
  }, [vaccine, isOpen]);

  async function handleSubmit(e) {
    if (e) e.preventDefault();
    if (!formData.name) return toast.error("Vaccine name is required.");

    setLoading(true);
    try {
      if (vaccine?.vaccine_id) {
        await updateVaccine(vaccine.vaccine_id, formData);
        toast.success("Medicine details updated!");
      } else {
        await createVaccine(formData);
        toast.success("New vaccine added to catalog!");
      }
      onClose();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={vaccine ? `Edit ${vaccine.name}` : "Add New Vaccine"}
      footer={
        <>
          <Button variant="ghost" onClick={onClose} disabled={loading}>Cancel</Button>
          <Button onClick={handleSubmit} loading={loading}>Save Changes</Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Input
          label="Medicine / Vaccine Name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          placeholder="e.g., DHPP (Distemper/Hepatitis/...)"
          required
        />
        
        <Input
          label="Booster Interval (Days)"
          type="number"
          value={formData.interval_days}
          onChange={(e) => setFormData({ ...formData, interval_days: parseInt(e.target.value) || 0 })}
          required
        />

        <div className="form-group">
          <label className="form-label font-bold text-gray-700">Clinical Description</label>
          <textarea
            className="form-textarea bg-surface border-theme-border focus:bg-card transition-all text-sm h-32"
            placeholder="Describe what this vaccine protects against or any special booster instructions..."
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          />
        </div>
      </form>
    </Modal>
  );
}
