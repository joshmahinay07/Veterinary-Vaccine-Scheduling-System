"use client";
import { useState } from "react";
import RegisterCustomerModal from "@/components/modals/RegisterCustomerModal";
import { Button } from "@/components/ui/Button";

export default function CustomersHeader() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className="page-header">
        <div className="page-header-left">
          <h1>Customers</h1>
          <p>Manage clinic clients and their contact information.</p>
        </div>
        <Button onClick={() => setIsOpen(true)}>Register Customer</Button>
      </div>

      <RegisterCustomerModal 
        isOpen={isOpen} 
        onClose={() => setIsOpen(false)} 
      />
    </>
  );
}
