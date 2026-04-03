"use client";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/Button";

export default function SeedPage() {
  const [status, setStatus] = useState("Ready to populate clinic data.");
  const [loading, setLoading] = useState(false);
  const supabase = createClient();

  async function handleSeed() {
    setLoading(true);
    setStatus("Cleaning and seeding...");

    try {
      // 1. Seed Veterinarians
      const { data: vets, error: vError } = await supabase.from('veterinarians').upsert([
        { name: "Sarah Jenkins", email: "dr.sarah@clinic.com", specializations: ["Dogs", "Cats"] },
        { name: "Michael Chen", email: "dr.chen@clinic.com", specializations: ["Surgery", "Exotics"] },
        { name: "Elena Rodriguez", email: "dr.elena@clinic.com", specializations: ["Vaccinology", "Internal Medicine"] },
      ]).select();

      if (vError) throw vError;

      // 2. Seed Customers
      const { data: customers, error: oError } = await supabase.from('customers').upsert([
        { name: "John Smith", email: "john@example.com", phone: "555-0101" },
        { name: "Emily Watson", email: "emily@example.com", phone: "555-0102" },
        { name: "David Miller", email: "david@example.com", phone: "555-0103" },
      ]).select();

      if (oError) throw oError;

      // 3. Seed Pets
      const { error: pError } = await supabase.from('pets').upsert([
        { customer_id: customers[0].customer_id, name: "Max", species: "Dog", breed: "Golden Retriever", birthdate: "2021-05-10" },
        { customer_id: customers[1].customer_id, name: "Luna", species: "Cat", breed: "Siamese", birthdate: "2022-02-15" },
        { customer_id: customers[2].customer_id, name: "Cooper", species: "Dog", breed: "Beagle", birthdate: "2020-11-20" },
      ]);

      if (pError) throw pError;

      // 4. Seed Vaccines
      const { error: v2Error } = await supabase.from('vaccines').upsert([
        { name: "Rabies (1-year)", description: "Core vaccine for dogs and cats", interval_days: 365 },
        { name: "DHPP (Distemper/Parvo)", description: "Standard canine combo vaccine", interval_days: 1095 },
        { name: "Bordetella", description: "Kennel cough prevention", interval_days: 180 },
        { name: "FVRCP", description: "Feline distemper/resp combo", interval_days: 1095 },
      ]);

      if (v2Error) throw v2Error;

      setStatus("Success! Clinic populated with vets, customers, pets, and vaccines!");
    } catch (error) {
      console.error(error);
      setStatus("Error seeding: " + error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-page">
      <div className="login-card text-center">
        <h1 className="login-heading">Database Seeder</h1>
        <p className="login-subheading">{status}</p>
        <div className="flex flex-col gap-3">
          <Button onClick={handleSeed} loading={loading} className="w-full">
            Populate Demo Data
          </Button>
          <a href="/login" className="btn btn-secondary w-full">Back to Login</a>
        </div>
      </div>
    </div>
  );
}
