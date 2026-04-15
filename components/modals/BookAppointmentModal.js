"use client";
import { useState, useEffect, useCallback } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Select } from "@/components/ui/Select";
import { Input } from "@/components/ui/Input";
import { createAppointment, updateAppointment } from "@/actions/appointments";
import { getClinicalStaff, getCustomerPets } from "@/actions/census";
import { createClient } from "@/lib/supabase/client";
import { toast } from "react-hot-toast";

const SYSTEM_DOCTOR_ID = '00000000-0000-0000-0000-000000000000';

const STATUS_OPTIONS = [
  { label: "Scheduled", value: "Scheduled" },
  { label: "On Going", value: "On Going" },
  { label: "Done", value: "Done" },
  { label: "Cancelled", value: "Cancelled" }
];

export default function BookAppointmentModal({ isOpen, onClose, appointment = null, isAdmin = false }) {
  const [loading, setLoading] = useState(false);
  const [pets, setPets] = useState([]);
  const [vets, setVets] = useState([]);
  
  const [formData, setFormData] = useState({
    pet_id: "",
    veterinarian_id: "",
    date: new Date().toISOString().split('T')[0],
    time: "09:00",
    status: "Scheduled",
    notes: ""
  });

  const supabase = createClient();

  const fetchCensus = useCallback(async () => {
    try {
      const v = await getClinicalStaff();
      // Only fetch ALL pets if Admin, otherwise get the customer's pets
      const p = await getCustomerPets();
      
      let activeVets = v || [];
      if (activeVets.length === 0) {
          activeVets = [{ veterinarian_id: SYSTEM_DOCTOR_ID, name: 'Clinical Lead on Duty', role: 'Staff' }];
      }
      
      setPets(p || []);
      setVets(activeVets);
    } catch (err) {
      console.error("Clinical Fetch Error:", err);
    }
  }, []);

  useEffect(() => {
    if (isOpen) {
      fetchCensus();
      if (appointment) {
          setFormData({
              pet_id: appointment.pet_id || "",
              veterinarian_id: appointment.veterinarian_id || "",
              date: appointment.appointment_date || new Date().toISOString().split('T')[0],
              time: appointment.appointment_time?.slice(0, 5) || "09:00",
              status: appointment.status || "Scheduled",
              notes: appointment.notes || ""
          });
      } else {
          setFormData({
              pet_id: "",
              veterinarian_id: "",
              date: new Date().toISOString().split('T')[0],
              time: "09:00",
              status: "Scheduled",
              notes: ""
          });
      }
    }
  }, [isOpen, appointment, fetchCensus]);

  async function handleSubmit(e) {
    if (e) e.preventDefault();
    if (!formData.pet_id || !formData.veterinarian_id) {
        return toast.error("Please fill all booking details (Professional Selection).");
    }

    setLoading(true);
    try {
      let finalVetId = formData.veterinarian_id;

      if (finalVetId === SYSTEM_DOCTOR_ID) {
         const { data: newVet, error: vetErr } = await supabase.from('veterinarians').insert({
            name: 'Dr. Sarah Smith',
            email: `dr.smith.${Date.now()}@veterinary.com`,
            role: 'Doctor',
            specialization: 'Staff Lead',
            is_active: true
         }).select().single();
         if (vetErr) throw new Error("Professional Registry Error");
         finalVetId = newVet.veterinarian_id;
      }

      const data = {
          pet_id: formData.pet_id,
          veterinarian_id: finalVetId,
          appointment_date: formData.date,
          appointment_time: `${formData.time}:00`,
          status: isAdmin ? formData.status : (appointment?.status || "Scheduled"),
          notes: formData.notes
      };

      if (appointment?.appointment_id) {
          await updateAppointment(appointment.appointment_id, data);
          toast.success("Visit updated! ✅");
      } else {
          await createAppointment(data);
          toast.success("Visit booked! 🗓️ Check email.");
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
      title={isAdmin && appointment ? "Edit Clinical Visit" : "Book New Clinical Visit"}
      footer={
        <>
          <Button variant="ghost" onClick={onClose} disabled={loading}>Cancel</Button>
          <Button onClick={handleSubmit} loading={loading}>{appointment ? 'Save Changes' : 'Confirm Booking'}</Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <Select
          label="PET / PATIENT"
          value={formData.pet_id}
          onChange={(e) => setFormData({ ...formData, pet_id: e.target.value })}
          options={[
            { label: "Select patient...", value: "" }, 
            ...pets.map(p => ({ label: `${p.name} (${p.breed || 'Pet'})`, value: p.pet_id }))
          ]}
          required
        />
        
        <Select
          label="ASSIGNED PROFESSIONAL"
          value={formData.veterinarian_id}
          onChange={(e) => setFormData({ ...formData, veterinarian_id: e.target.value })}
          options={[
            { label: "Select doctor/staff...", value: "" }, 
            ...vets.map(v => {
               const needsDr = v.role === 'Doctor' && !v.name?.startsWith('Dr.');
               return { label: `${needsDr ? 'Dr. ' : ''}${v.name}`, value: v.veterinarian_id };
            })
          ]}
          required
        />

        <div className="grid grid-cols-2 gap-4 bg-surface/50 p-4 rounded-xl border-2 border-dashed border-theme-border">
           <Input 
              label="DATE OF VISIT" 
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              required
           />
           <Input 
              label="TIME" 
              type="time" 
              value={formData.time}
              onChange={(e) => setFormData({ ...formData, time: e.target.value })}
              required
           />
        </div>

        {/* ⚖️ ADMINISTRATIVE OVERSIGHT: Only shown to Admin staff */}
        {isAdmin && (
          <Select
            label="MEDICAL STATUS (ADMIN ONLY)"
            value={formData.status}
            onChange={(e) => setFormData({ ...formData, status: e.target.value })}
            options={STATUS_OPTIONS}
            required
          />
        )}

        <Input 
            label="REASON FOR VISIT / SYMPTOMS"
            placeholder="e.g. Annual check-up, Coughing"
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
        />
      </form>
    </Modal>
  );
}
