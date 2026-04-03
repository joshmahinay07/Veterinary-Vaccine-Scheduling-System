"use client";
import { useState } from "react";
import BookAppointmentModal from "@/components/modals/BookAppointmentModal";
import AddPetModal from "@/components/modals/AddPetModal";
import { Button } from "@/components/ui/Button";

export default function DashboardHeader() {
  const [isAptOpen, setIsAptOpen] = useState(false);
  const [isPetOpen, setIsPetOpen] = useState(false);

  return (
    <>
      <div className="page-header">
        <div className="page-header-left">
          <h1>Clinic Dashboard</h1>
          <p>Welcome back! Here's what's happening today.</p>
        </div>
        <div className="flex gap-2">
            <Button variant="ghost" onClick={() => setIsPetOpen(true)}>Add Pet</Button>
            <Button onClick={() => setIsAptOpen(true)}>Book Appointment</Button>
        </div>
      </div>

      <BookAppointmentModal 
        isOpen={isAptOpen} 
        onClose={() => setIsAptOpen(false)} 
      />
      <AddPetModal 
        isOpen={isPetOpen} 
        onClose={() => setIsPetOpen(false)} 
      />
    </>
  );
}
