"use client";
import { useState } from "react";
import AddPetModal from "@/components/modals/AddPetModal";
import { Button } from "@/components/ui/Button";

export default function PetsHeader() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className="page-header">
        <div className="page-header-left">
          <h1>Pets</h1>
          <p>Register and monitor pet profiles across the clinic.</p>
        </div>
        <Button onClick={() => setIsOpen(true)}>Add Pet</Button>
      </div>

      <AddPetModal 
        isOpen={isOpen} 
        onClose={() => setIsOpen(false)} 
      />
    </>
  );
}
