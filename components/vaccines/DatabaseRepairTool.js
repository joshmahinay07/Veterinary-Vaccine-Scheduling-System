"use client";
import { Button } from "@/components/ui/Button";
import { toast } from "react-hot-toast";

export default function DatabaseRepairTool() {
  function handleFix() {
    const sql = "ALTER TABLE vaccines ADD COLUMN IF NOT EXISTS is_available BOOLEAN DEFAULT TRUE; ALTER TABLE vaccines ADD COLUMN IF NOT EXISTS is_active BOOLEAN DEFAULT TRUE;";
    
    try {
      navigator.clipboard.writeText(sql);
      toast.success("SQL Command Copied!", {
        description: "Now paste this into your Supabase SQL Editor.",
        duration: 5000,
      });
      alert("✅ SQL Command Copied!\n\n1. Go to your Supabase Dashboard.\n2. Open the SQL Editor.\n3. Paste and RUN this command to fix the 'is_available' error.");
    } catch (err) {
      toast.error("Failed to copy. Please copy manually: " + sql);
    }
  }

  return (
    <Button 
      variant="outline" 
      className="border-danger text-danger hover:bg-danger/5 font-bold"
      onClick={handleFix}
    >
      🛠️ Fix Database Errors
    </Button>
  );
}
