"use client";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/Button";

export default function DebugUserPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState("Enter your credentials to diagnose the issue.");
  const [loading, setLoading] = useState(false);
  const supabase = createClient();

  async function handleDiagnose() {
    setLoading(true);
    setStatus("Diagnosing... Checking Auth status.");

    try {
      // Attempt login to get specific error
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });

      if (error) {
        if (error.message.includes("Email not confirmed")) {
          setStatus("❌ Error: Your email is not confirmed. Please check your inbox or disable 'Confirm Email' in the Supabase Dashboard.");
        } else if (error.message.includes("Invalid login credentials")) {
          setStatus("❌ Error: Wrong password or user doesn't exist. Try signing up again with this email.");
        } else {
          setStatus("❌ Error: " + error.message);
        }
      } else {
        setStatus("✅ Success! Your credentials are valid. Redirecting you in 2 seconds...");
        setTimeout(() => window.location.href = "/admin/dashboard", 2000);
      }
    } catch (err) {
      setStatus("❌ System Error: " + err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <h1 className="login-heading">Login Diagnoser</h1>
        <p className="login-subheading">{status}</p>
        
        <div className="flex flex-col gap-3 mt-4">
          <input 
            type="email" 
            placeholder="Email Address" 
            className="form-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input 
            type="password" 
            placeholder="Password" 
            className="form-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <Button onClick={handleDiagnose} loading={loading} className="w-full">
            Diagnose My Login
          </Button>
          <div className="divider my-4" />
          <p className="text-xs text-muted text-center">
            Tip: If you're stuck, use the Sign Up page first to ensure the user exists in the database.
          </p>
        </div>
      </div>
    </div>
  );
}
