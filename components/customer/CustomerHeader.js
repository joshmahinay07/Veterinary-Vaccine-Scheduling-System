"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import BookAppointmentModal from "@/components/modals/BookAppointmentModal";
import AddPetModal from "@/components/modals/AddPetModal";
import { Button } from "@/components/ui/Button";

export default function CustomerHeader({ customerName, customerId, hasPets = true }) {
  const [isAptOpen, setIsAptOpen] = useState(false);
  const [isPetOpen, setIsPetOpen] = useState(false);
  const router = useRouter();

  return (
    <>
      <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold mb-1">My Pets</h1>
          <p className="text-text-muted">Overview of your furry friends and their health status.</p>
        </div>
        <div className="flex gap-2">
            <Button variant="ghost" onClick={() => setIsPetOpen(true)}>Add New Pet</Button>
            <Button onClick={() => setIsAptOpen(true)} className="bg-primary hover:bg-primary-hover shadow-lg shadow-primary/20">Book Appointment</Button>
        </div>
      </div>

      {!hasPets && (
        <div className="w-full card p-6 lg:p-16 text-center bg-card border-dashed border-2 border-theme-border mb-16 shadow-none hover:shadow-xl transition-all duration-300">
          <div className="text-6xl mb-6 grayscale opacity-20 hover:grayscale-0 hover:opacity-100 cursor-default transition-all duration-300">👋</div>
          <h3 className="font-black text-slate-800 text-2xl mb-2 tracking-tight">Welcome to the Clinic!</h3>
          <p className="text-text-muted mb-8 max-w-sm mx-auto font-medium">Add your first pet profile to begin tracking their vaccines and scheduling visits.</p>
          <div className="flex justify-center">
             <button onClick={() => setIsPetOpen(true)} className="px-8 py-3 bg-primary hover:bg-primary-hover hover:-translate-y-1 transition-all duration-200 text-white rounded-2xl font-bold shadow-xl shadow-primary/20 cursor-pointer">Get Started Now</button>
          </div>
        </div>
      )}

      <BookAppointmentModal 
        isOpen={isAptOpen} 
        customerId={customerId}
        onClose={() => {
            setIsAptOpen(false);
            router.refresh();
        }} 
      />
      <AddPetModal 
        isOpen={isPetOpen} 
        customerId={customerId}
        onClose={() => {
            setIsPetOpen(false);
            router.refresh();
        }} 
      />
    </>
  );
}
