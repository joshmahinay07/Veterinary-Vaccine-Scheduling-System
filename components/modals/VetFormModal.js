"use client";
import { useState, useEffect } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { createVeterinarian, updateVeterinarian } from "@/actions/vets";
import { toast } from "react-hot-toast";

export default function VetFormModal({ isOpen, onClose, vet = null }) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    specialization: "",
    license_number: "",
    role: "Doctor",
    phone: "",
    email: ""
  });

  useEffect(() => {
    if (vet) {
      setFormData({
        name: vet.name || "",
        specialization: vet.specialization || "",
        license_number: vet.license_number || "",
        role: vet.role || "Doctor",
        phone: vet.phone || "",
        email: vet.email || ""
      });
    } else {
      setFormData({
        name: "",
        specialization: "",
        license_number: "",
        role: "Doctor",
        phone: "",
        email: ""
      });
    }
  }, [vet, isOpen]);

  async function handleSubmit(e) {
    if (e) e.preventDefault();
    if (!formData.name) return toast.error("Staff name is required.");

    setLoading(true);
    try {
      if (vet?.veterinarian_id) {
        await updateVeterinarian(vet.veterinarian_id, formData);
        toast.success("Profile updated!");
      } else {
        await createVeterinarian(formData);
        toast.success(`${formData.role} registered successfully! ✅`);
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
      title={vet ? `Edit ${vet.role}` : "Register New Medical Member"}
      footer={
        <>
          <Button variant="ghost" onClick={onClose} disabled={loading}>Cancel</Button>
          <Button onClick={handleSubmit} loading={loading}>Save Member</Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <div className="grid grid-cols-3 gap-4">
            <div className="col-span-1">
                <Select
                  label="Medical Role"
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  options={[
                    { label: "Doctor 🩺", value: "Doctor" },
                    { label: "Clinic Staff 📋", value: "Staff" }
                  ]}
                  required
                />
            </div>
            <div className="col-span-2">
                <Input
                  label="Full Name"
                  placeholder="e.g. Dr. John Doe"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
            </div>
        </div>

        <Input
          label="Specialization"
          placeholder="e.g. Surgery, Immunizations"
          value={formData.specialization}
          onChange={(e) => setFormData({ ...formData, specialization: e.target.value })}
        />
        <Input
          label="License Number"
          placeholder="e.g. VET-123456"
          value={formData.license_number}
          onChange={(e) => setFormData({ ...formData, license_number: e.target.value })}
        />
        <div className="grid grid-cols-2 gap-4 mt-2">
            <Input label="Email Address" type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
            <Input label="Phone Number" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
        </div>
      </form>
    </Modal>
  );
}
