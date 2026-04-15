"use client";
import { useState, useEffect } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { updateAvailability } from "@/actions/availability";
import { toast } from "react-hot-toast";

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export default function EditAvailabilityModal({ isOpen, onClose, vet, currentAvailability = [] }) {
  const [loading, setLoading] = useState(false);
  const [shifts, setShifts] = useState(
    DAYS.map((_, i) => ({
      day_of_week: i,
      start_time: "08:00",
      end_time: "17:00",
      is_available: true,
      daily_cap: 20
    }))
  );

  useEffect(() => {
    if (currentAvailability.length > 0) {
      // Create a map for easy lookup
      const map = {};
      currentAvailability.forEach(a => map[a.day_of_week] = a);

      setShifts(
        DAYS.map((_, i) => {
          const s = map[i];
          if (s) {
            return {
              day_of_week: i,
              start_time: s.start_time.slice(0, 5),
              end_time: s.end_time.slice(0, 5),
              is_available: s.is_available,
              daily_cap: s.daily_cap
            };
          }
          return { day_of_week: i, start_time: "08:00", end_time: "17:00", is_available: false, daily_cap: 0 };
        })
      );
    }
  }, [currentAvailability, isOpen]);

  const updateShift = (dayIndex, field, value) => {
    const newShifts = [...shifts];
    newShifts[dayIndex] = { ...newShifts[dayIndex], [field]: value };
    setShifts(newShifts);
  };

  async function handleSubmit() {
    setLoading(true);
    try {
      // Add vet ID to all shifts before submission
      const shiftsWithVet = shifts.map(s => ({ ...s, veterinarian_id: vet.veterinarian_id }));
      await updateAvailability(vet.veterinarian_id, shiftsWithVet);
      toast.success("Doctor schedule updated! 🩺");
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
      title={`Weekly Schedule: Dr. ${vet?.name}`}
      size="xl"
      footer={
        <>
          <Button variant="ghost" onClick={onClose} disabled={loading}>Cancel</Button>
          <Button onClick={handleSubmit} loading={loading}>Apply Schedule Changes</Button>
        </>
      }
    >
      <div className="flex flex-col gap-4 max-h-[60vh] overflow-y-auto px-1">
        {DAYS.map((day, i) => (
          <div key={day} className={`grid grid-cols-5 gap-3 items-center p-4 rounded-xl border transition-all ${shifts[i].is_available ? 'bg-card border-theme-border shadow-sm' : 'bg-surface border-dashed border-theme-border opacity-60 grayscale'}`}>
            <div className="col-span-1">
              <label className="flex items-center gap-2 cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={shifts[i].is_available} 
                  onChange={(e) => updateShift(i, 'is_available', e.target.checked)}
                  className="w-4 h-4 rounded text-primary"
                />
                <span className={`text-sm font-extrabold ${shifts[i].is_available ? 'text-text-main' : 'text-text-muted'}`}>{day}</span>
              </label>
            </div>
            
            <div className="col-span-1">
              <Input
                label="Start"
                type="time"
                disabled={!shifts[i].is_available}
                value={shifts[i].start_time}
                onChange={(e) => updateShift(i, 'start_time', e.target.value)}
              />
            </div>
            
            <div className="col-span-1">
              <Input
                label="End"
                type="time"
                disabled={!shifts[i].is_available}
                value={shifts[i].end_time}
                onChange={(e) => updateShift(i, 'end_time', e.target.value)}
              />
            </div>

            <div className="col-span-1">
              <Input
                label="Daily Cap"
                type="number"
                disabled={!shifts[i].is_available}
                value={shifts[i].daily_cap}
                onChange={(e) => updateShift(i, 'daily_cap', parseInt(e.target.value) || 0)}
              />
            </div>

            <div className="col-span-1 text-center">
               {!shifts[i].is_available && (
                   <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest">Marked OFF</span>
               )}
            </div>
          </div>
        ))}
      </div>
    </Modal>
  );
}
