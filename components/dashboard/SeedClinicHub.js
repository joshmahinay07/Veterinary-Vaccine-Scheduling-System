"use client";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/Button";
import { toast } from "react-hot-toast";

export default function SeedClinicHub() {
  const [loading, setLoading] = useState(false);
  const supabase = createClient();

  async function initializeClinic() {
    setLoading(true);
    try {
      // 1. Check for pet
      const { data: pet } = await supabase.from('pets').select('pet_id').single();
      if (!pet) throw new Error("Please add your first pet (🐾) before seeding records!");

      // 2. Add Dr. Smith
      const { data: vet, error: vetErr } = await supabase.from('veterinarians').insert({
        name: 'Dr. Sarah Smith',
        role: 'Doctor',
        specialization: 'Internal Medicine',
        is_active: true
      }).select().single();
      if (vetErr) throw vetErr;

      // 3. Add Vaccine
      const { data: vac, error: vacErr } = await supabase.from('vaccines').insert({
        name: 'Rabies (Core Vak)',
        description: 'Global medical standard immunization.',
        interval_days: 365,
        is_available: true,
        is_active: true
      }).select().single();
      if (vacErr) throw vacErr;

      // 4. Log successful immunization
      const today = new Date();
      const nextDate = new Date();
      nextDate.setDate(today.getDate() + 365);

      const { error: logErr } = await supabase.from('vaccination_records').insert({
        pet_id: pet.pet_id,
        vaccine_id: vac.vaccine_id,
        veterinarian_id: vet.veterinarian_id,
        date_given: today.toISOString().split('T')[0],
        next_due_date: nextDate.toISOString().split('T')[0],
        notes: 'Initial clinical induction for system verification.'
      });
      if (logErr) throw logErr;

      toast.success("Clinic census initialized! 🛡️ Medical records are now active.");
      window.location.reload();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mt-12 p-5 lg:p-10 bg-primary/5 rounded-[3rem] border-2 border-dashed border-primary/20 text-center group hover:bg-primary/10 transition-all cursor-pointer" onClick={initializeClinic}>
       <div className="text-4xl mb-4 group-hover:scale-125 transition-transform duration-500">🧪</div>
       <h3 className="text-xl font-black text-primary tracking-tight">Perform Clinical System Induction</h3>
       <p className="text-[11px] font-black text-primary/60 uppercase tracking-widest mt-2">Initialize your first Doctor, Vaccine, and Medical Record with one click.</p>
       <Button 
         loading={loading}
         className="mt-8 bg-primary hover:bg-primary-dark shadow-xl shadow-primary/20 px-12 h-14 rounded-2xl font-black text-[12px] uppercase tracking-widest"
       >
         Activate Full Census
       </Button>
    </div>
  );
}
