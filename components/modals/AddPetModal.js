"use client";
import { useState, useEffect } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { createPet } from "@/actions/pets";
import { createClient } from "@/lib/supabase/client";
import { toast } from "react-hot-toast";

export default function AddPetModal({ isOpen, onClose, customerId }) {
  const [loading, setLoading] = useState(false);
  const [customers, setCustomers] = useState([]);
  const [formData, setFormData] = useState({
    customer_id: customerId || "",
    name: "",
    species: "Dog",
    breed: "",
    birthdate: "",
    is_active: true
  });

  // Consolidated Stability Hook for Clinic Logic
  useEffect(() => {
    if (isOpen) {
      // 1. Sync Customer Identity
      setFormData(prev => ({ ...prev, customer_id: customerId || "" }));

      // 2. Load Owners List (Admin Mode Only)
      if (!customerId) {
        const fetchOwners = async () => {
          const supabase = createClient();
          const { data } = await supabase.from('customers').select('customer_id, name').eq('is_active', true).order('name');
          setCustomers(data || []);
        };
        fetchOwners();
      }
    }
  }, [isOpen, customerId]);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!formData.customer_id) return toast.error("Owner selection is required.");
    
    setLoading(true);
    try {
      await createPet(formData);
      toast.success("Pet profile created!");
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
      title="Register New Pet"
      footer={
        <>
          <Button variant="ghost" onClick={onClose} disabled={loading}>Cancel</Button>
          <Button onClick={handleSubmit} loading={loading}>Save Profile</Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        {!customerId && (
          <Select
            label="Select Owner"
            value={formData.customer_id}
            onChange={(e) => setFormData({ ...formData, customer_id: e.target.value })}
            options={[
              { label: "Choose a customer...", value: "" },
              ...customers.map(c => ({ label: c.name, value: c.customer_id }))
            ]}
            required
          />
        )}
        
        <Input
          label="Pet's Name"
          placeholder="e.g. Buddy, Max, Luna"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
        />
        
        <div className="grid grid-cols-2 gap-4">
          <Select
            label="Species"
            value={formData.species}
            onChange={(e) => setFormData({ ...formData, species: e.target.value })}
            options={[
              { label: "Dog", value: "Dog" },
              { label: "Cat", value: "Cat" },
              { label: "Bird", value: "Bird" },
              { label: "Rabbit", value: "Rabbit" },
              { label: "Other", value: "Exotic" },
            ]}
          />
          <Input
            label="Breed"
            placeholder="e.g. Golden Retriever"
            value={formData.breed}
            onChange={(e) => setFormData({ ...formData, breed: e.target.value })}
          />
        </div>
        <Input
          label="Estimated Birthdate"
          type="date"
          value={formData.birthdate}
          onChange={(e) => setFormData({ ...formData, birthdate: e.target.value })}
        />
      </form>
    </Modal>
  );
}
