"use client";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/Button";
import { toast } from "react-hot-toast";

export default function DeepSystemSeed() {
  const [loading, setLoading] = useState(false);
  const supabase = createClient();

  async function handleInduction() {
    setLoading(true);
    const id = toast.loading("Staffing your clinic...");
    try {
      // 1. Initial Staffing (Multi-Doctor Roster)
      const { error: vetErr } = await supabase.from('veterinarians').insert([
        { name: 'Dr. Sarah Smith', role: 'Doctor', specialization: 'Internal Medicine', is_active: true },
        { name: 'Dr. Michael Chen', role: 'Doctor', specialization: 'Surgery & Trauma', is_active: true },
        { name: 'Dr. Emily Brown', role: 'Doctor', specialization: 'Feline Specialist', is_active: true }
      ]);
      if (vetErr) throw vetErr;

      // 2. Initial Inventory (Core Vaccines)
      const { error: vacErr } = await supabase.from('vaccines').insert([
        { name: 'Rabies (3-Year)', description: 'Essential core vaccine.', interval_days: 1095, is_available: true, is_active: true },
        { name: 'Distemper/Parvo', description: 'Core protection suite.', interval_days: 365, is_available: true, is_active: true },
        { name: 'Bordetella', description: 'Kennel cough protection.', interval_days: 180, is_available: true, is_active: true }
      ]);
      if (vacErr) throw vacErr;

      toast.success("Clinic Roster Synchronized! 🩺 Doctors are now available for booking.", { id });
      window.location.reload();
    } catch (err) {
      toast.error(`Induction Error: ${err.message}`, { id });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card bg-primary text-white p-6 lg:p-12 rounded-[4rem] shadow-2xl shadow-primary/30 flex flex-col items-center text-center group hover:scale-[1.02] transition-all duration-500 overflow-hidden relative">
        {/* ANIMATED DECOR */}
        <div className="absolute top-0 right-0 p-5 lg:p-10 opacity-10 text-[180px] pointer-events-none group-hover:rotate-12 transition-transform duration-700">🩺</div>
        
        <div className="relative z-10">
            <div className="w-20 h-20 bg-card/20 rounded-3xl flex items-center justify-center text-4xl mb-8 backdrop-blur-md mx-auto">🚀</div>
            <h2 className="text-3xl font-black tracking-tighter mb-4">Initialize Clinic Workforce</h2>
            <p className="text-sm font-medium text-white/70 max-w-xs mx-auto leading-relaxed mb-10">
               Staff your clinic with its first professional roster and core medical inventory to activate all booking features.
            </p>
            <Button 
                onClick={handleInduction}
                loading={loading}
                className="bg-card text-primary hover:bg-surface border-none px-12 h-16 rounded-[2rem] font-black text-[12px] uppercase tracking-[0.2em] shadow-xl shadow-black/10"
            >
                Staff My Clinic Now
            </Button>
        </div>
    </div>
  );
}
