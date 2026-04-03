"use client";
import { useState, useEffect } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { createCustomer, updateCustomer } from "@/actions/customers";
import { toast } from "react-hot-toast";

export default function RegisterCustomerModal({ isOpen, onClose, customer = null }) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: ""
  });

  useEffect(() => {
    if (customer) {
      setFormData({
        name: customer.name || "",
        email: customer.email || "",
        phone: customer.phone || "",
        address: customer.address || ""
      });
    } else {
      setFormData({
        name: "",
        email: "",
        phone: "",
        address: ""
      });
    }
  }, [customer, isOpen]);

  async function handleSubmit(e) {
    if (e) e.preventDefault();
    if (!formData.name) return toast.error("Full name is required.");

    setLoading(true);
    try {
      if (customer?.customer_id) {
        await updateCustomer(customer.customer_id, formData);
        toast.success("Client profile updated!");
      } else {
        await createCustomer(formData);
        toast.success("New customer registered!");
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
      title={customer ? `Edit ${customer.name}` : "Register New Customer"}
      footer={
        <>
          <Button variant="ghost" onClick={onClose} disabled={loading}>Cancel</Button>
          <Button onClick={handleSubmit} loading={loading}>Save Client</Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <Input
          label="Full Name"
          placeholder="e.g. John Doe"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
        />
        <Input
          label="Email Address"
          type="email"
          placeholder="john@example.com"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        />
        <Input
          label="Phone Number"
          placeholder="555-010-0000"
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          required
        />
        <div className="form-group mb-0">
          <label className="form-label">Home Address</label>
          <textarea
            className="form-textarea h-24"
            placeholder="123 Street, City..."
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
          />
        </div>
      </form>
    </Modal>
  );
}
