"use client";
import { useState, useEffect } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Select } from "@/components/ui/Select";
import { Input } from "@/components/ui/Input";
import { createClient } from "@/lib/supabase/client";
import { createVaccinationRecord } from "@/actions/records";
import { toast } from "react-hot-toast";

export default function AddVaccineLogModal({ isOpen, onClose }) {
  const [loading, setLoading] = useState(false);
  const [pets, setPets] = useState([]);
  const [vaccines, setVaccines] = useState([]);
  const [vets, setVets] = useState([]);
  
  const [formData, setFormData] = useState({
    pet_id: "",
    vaccine_id: "",
    veterinarian_id: "",
    date_given: new Date().toISOString().split('T')[0],
    next_due_date: "",
    notes: ""
  });

  const supabase = createClient();

  useEffect(() => {
    if (isOpen) {
      const fetchData = async () => {
        const { data: p } = await supabase.from('pets').select('pet_id, name').eq('is_active', true);
        const { data: v } = await supabase.from('vaccines').select('vaccine_id, name, interval_days').eq('is_active', true);
        const { data: vt } = await supabase.from('veterinarians').select('veterinarian_id, name').eq('is_active', true);
        setPets(p || []);
        setVaccines(v || []);
        setVets(vt || []);
      };
      fetchData();
    }
  }, [isOpen]);

  // Auto-calculate next due date when vaccine or date given changes
  useEffect(() => {
    if (formData.vaccine_id && formData.date_given) {
       const selectedVac = vaccines.find(v => v.vaccine_id === formData.vaccine_id);
       if (selectedVac?.interval_days) {
          const date = new Date(formData.date_given);
          date.setDate(date.getDate() + selectedVac.interval_days);
          setFormData(prev => ({ ...prev, next_due_date: date.toISOString().split('T')[0] }));
       }
    }
  }, [formData.vaccine_id, formData.date_given, vaccines]);

  async function handleSubmit(e) {
    if (e) e.preventDefault();
    if (!formData.pet_id || !formData.vaccine_id || !formData.veterinarian_id || !formData.date_given || !formData.next_due_date) {
        return toast.error("Please fill all required medical fields.");
    }

    setLoading(true);
    try {
      await createVaccinationRecord(formData);
      toast.success("Medical record saved! 🛡️");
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
      title="Log New Vaccination"
      footer={
        <>
          <Button variant="ghost" onClick={onClose} disabled={loading}>Cancel</Button>
          <Button onClick={handleSubmit} loading={loading}>Save Medical Entry</Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Select
          label="Pet / Patient"
          value={formData.pet_id}
          onChange={(e) => setFormData({ ...formData, pet_id: e.target.value })}
          options={[{ label: "Select pet...", value: "" }, ...pets.map(p => ({ label: p.name, value: p.pet_id }))]}
          required
        />
        
        <Select
          label="Vaccine / Treatment"
          value={formData.vaccine_id}
          onChange={(e) => setFormData({ ...formData, vaccine_id: e.target.value })}
          options={[{ label: "Select vaccine...", value: "" }, ...vaccines.map(v => ({ label: v.name, value: v.vaccine_id }))]}
          required
        />
        
        <Select
          label="Administering Veterinarian"
          value={formData.veterinarian_id}
          onChange={(e) => setFormData({ ...formData, veterinarian_id: e.target.value })}
          options={[{ label: "Select Dr...", value: "" }, ...vets.map(v => ({ label: v.name, value: v.veterinarian_id }))]}
          required
        />

        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Date Given"
            type="date"
            value={formData.date_given}
            onChange={(e) => setFormData({ ...formData, date_given: e.target.value })}
            required
          />
          <Input
            label="Next Due Date"
            type="date"
            value={formData.next_due_date}
            onChange={(e) => setFormData({ ...formData, next_due_date: e.target.value })}
            required
          />
        </div>

        <Input 
            label="Notes / Lot Number"
            placeholder="e.g. Lot #123456, no adverse reaction"
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
        />
        
        {formData.next_due_date && (
            <p className="text-[10px] font-bold text-text-muted uppercase tracking-widest text-center mt-2 border-t pt-4">
              🛡️ Booster scheduled for {new Date(formData.next_due_date).toLocaleDateString()}
            </p>
        )}
      </form>
    </Modal>
  );
}
