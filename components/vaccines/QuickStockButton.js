"use client";
import { useState } from "react";
import { quickStockVaccines } from "@/actions/seed";
import { toast } from "react-hot-toast";

export default function QuickStockButton() {
  const [loading, setLoading] = useState(false);

  async function handleStock() {
    setLoading(true);
    try {
      await quickStockVaccines();
      toast.success("Pharmacy fully stocked with core vaccines!");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col items-center justify-center p-20 bg-primary-light/10 border-2 border-dashed border-primary/20 rounded-3xl mt-10">
        <div className="text-6xl mb-4">🏥</div>
        <h2 className="text-2xl font-bold mb-2">Pharmacy is Empty</h2>
        <p className="text-muted mb-8 max-w-sm text-center">Would you like to instantly stock your clinic with essential pet vaccines like Rabies, Parvo, and Distemper?</p>
        <button 
            onClick={handleStock}
            disabled={loading}
            className="btn btn-primary px-10 py-4 text-lg font-bold shadow-xl shadow-primary/20"
        >
            {loading ? 'Stocking Fridge...' : 'Quick Stock Pharmacy'}
        </button>
    </div>
  );
}
