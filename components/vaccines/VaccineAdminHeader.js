"use client";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import VaccineFormModal from "@/components/modals/VaccineFormModal";

export default function VaccineAdminHeader() {
  const [showAdd, setShowAdd] = useState(false);

  return (
    <div className="page-header">
      <div className="page-header-left">
        <h1 className="text-2xl font-bold text-text-main mb-1">Vaccine Catalog & Inventory</h1>
        <p className="text-sm text-text-muted">Manage the clinic's digital pharmacy, booster rules, and daily availability status.</p>
      </div>
      <div className="flex gap-3 items-start">
        <Button onClick={() => setShowAdd(true)} className="btn btn-primary shadow-sm">
           <span className="text-lg">➕</span> Add New Vaccine
        </Button>
      </div>

      <VaccineFormModal 
        isOpen={showAdd} 
        onClose={() => setShowAdd(false)} 
      />
    </div>
  );
}
