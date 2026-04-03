"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function CustomerLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const { data, error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (authError) {
      setError(authError.message);
      setLoading(false);
      return;
    }

    if (data.session) {
      try {
        router.refresh();
        router.push("/customer/dashboard");
      } catch (err) {
        window.location.href = "/customer/dashboard";
      }
    } else {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md animate-clinical-pop">
        <div className="bg-white py-8 px-4 shadow-[0_20px_50px_rgba(0,0,0,0.05)] sm:rounded-3xl border border-slate-100 sm:px-10 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_40px_80px_rgba(16,185,129,0.1)] relative">
          
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-20 h-20 bg-gradient-to-br from-primary to-primary-hover rounded-2xl flex items-center justify-center text-white text-3xl font-black shadow-xl shadow-primary/40 transform -rotate-6 hover:rotate-0 transition-transform duration-300">🐾</div>
          
          <div className="flex flex-col items-center mb-8 mt-6">
            <h2 className="text-center text-3xl font-extrabold text-slate-800 tracking-tight">VetSchedule</h2>
            <p className="mt-1 text-center text-sm font-black uppercase tracking-widest text-primary">PetOwner Portal</p>
          </div>

          <h1 className="text-xl font-bold text-slate-800 mb-1">Welcome Back</h1>
          <p className="text-sm text-slate-500 mb-6 font-medium">Sign in to manage your pets.</p>

          {error && <div className="mb-4 bg-danger-light border border-danger/20 text-danger text-sm font-bold p-3 rounded-xl flex items-center gap-2">⚠ {error}</div>}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                className="form-input"
                placeholder="you@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Password</label>
              <input
                type="password"
                className="form-input"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary w-full mt-2 py-3 text-lg" disabled={loading}>
              {loading ? "Signing In..." : "Sign In"}
            </button>
          </form>

          <p className="mt-8 text-center text-slate-500 text-sm font-medium">
            Don't have an account? <a href="/customer/signup" className="text-primary font-bold hover:underline">Sign Up</a>
          </p>
        </div>
      </div>
    </div>
  );
}
