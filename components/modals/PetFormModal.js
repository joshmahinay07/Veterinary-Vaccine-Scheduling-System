"use client";
import { useState, useEffect } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { createPet, updatePet } from "@/actions/pets";
import { createClient } from "@/lib/supabase/client";
import { toast } from "react-hot-toast";

export default function PetFormModal({ isOpen, onClose, pet = null }) {
  const [loading, setLoading] = useState(false);
  const [customers, setCustomers] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    species: "Dog",
    breed: "",
    birthdate: "",
    customer_id: ""
  });

  const supabase = createClient();

  useEffect(() => {
    async function fetchCustomers() {
      const { data } = await supabase.from('customers').select('customer_id, name').eq('is_active', true).order('name');
      setCustomers(data || []);
    }
    if (isOpen) fetchCustomers();
  }, [isOpen]);

  useEffect(() => {
    if (pet) {
      setFormData({
        name: pet.name || "",
        species: pet.species || "Dog",
        breed: pet.breed || "",
        birthdate: pet.birthdate || "",
        customer_id: pet.customer_id || ""
      });
    } else {
      setFormData({
        name: "",
        species: "Dog",
        breed: "",
        birthdate: "",
        customer_id: ""
      });
    }
  }, [pet, isOpen]);

  async function handleSubmit(e) {
    if (e) e.preventDefault();
    if (!formData.name) return toast.error("Pet name is required.");
    if (!formData.customer_id) return toast.error("Please select an owner.");

    setLoading(true);
    try {
      if (pet?.pet_id) {
        await updatePet(pet.pet_id, formData);
        toast.success("Pet profile updated!");
      } else {
        await createPet(formData);
        toast.success("New patient registered!");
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
      title={pet ? `Edit ${pet.name}` : "Register New Patient"}
      footer={
        <>
          <Button variant="ghost" onClick={onClose} disabled={loading}>Cancel</Button>
          <Button onClick={handleSubmit} loading={loading}>Save Patient</Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <Input
          label="Pet Name"
          placeholder="e.g. Buddy"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
        />
        
        <div className="form-group">
            <label className="form-label">Species</label>
            <select 
                className="form-select"
                value={formData.species}
                onChange={(e) => setFormData({ ...formData, species: e.target.value })}
            >
                <option value="Dog">Dog 🐕</option>
                <option value="Cat">Cat 🐈</option>
                <option value="Bird">Bird 🦜</option>
                <option value="Rabbit">Rabbit 🐇</option>
                <option value="Other">Other</option>
            </select>
        </div>

        <Input
          label="Breed"
          placeholder="e.g. Golden Retriever"
          value={formData.breed}
          onChange={(e) => setFormData({ ...formData, breed: e.target.value })}
        />

        <Input
          label="Birthdate (Optional)"
          type="date"
          value={formData.birthdate}
          onChange={(e) => setFormData({ ...formData, birthdate: e.target.value })}
        />

        <div className="form-group mb-0">
            <label className="form-label font-bold text-gray-700">Owner (Existing Customer)</label>
            <select 
                className="form-select"
                value={formData.customer_id}
                onChange={(e) => setFormData({ ...formData, customer_id: e.target.value })}
                required
            >
                <option value="">Select Owner...</option>
                {customers.map(c => (
                    <option key={c.customer_id} value={c.customer_id}>{c.name}</option>
                ))}
            </select>
        </div>
      </form>
    </Modal>
  );
}
