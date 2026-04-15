"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function CustomerLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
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
    <div className="min-h-screen bg-surface flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md animate-clinical-pop">
        <div className="bg-card py-10 px-4 shadow-[0_20px_50px_rgba(0,0,0,0.05)] sm:rounded-3xl border border-theme-border sm:px-10 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_40px_80px_rgba(16,185,129,0.1)]">
          
          <div className="flex flex-col items-center mb-8 mt-6">
            <h2 className="text-center text-3xl font-extrabold text-text-main tracking-tight">VetCare</h2>
            <p className="mt-1 text-center text-sm font-black uppercase tracking-widest text-primary">PetOwner Portal</p>
          </div>

          <h1 className="text-xl font-bold text-text-main mb-1">Welcome Back</h1>
          <p className="text-sm text-text-muted mb-6 font-medium">Sign in to manage your pets.</p>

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
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  className="form-input pr-12"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-text-muted hover:text-primary transition-colors focus:outline-none"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9.88 9.88L3 3m1.42 1.42L5.64 5.64M21 21l-1.42-1.42M18.36 18.36L17.14 17.14M2 12s3-7 10-7a9.91 9.91 0 0 1 5 1.35M21.99 12s-3 7-10 7a9.7 9.7 0 0 1-5-1.35"/><circle cx="12" cy="12" r="3"/><path d="M4 12c1.5 2.5 4 4.5 8 4.5s6.5-2 8-4.5"/></svg>
                  ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
                  )}
                </button>
              </div>
            </div>

            <button type="submit" className="btn btn-primary w-full mt-2 py-3 text-lg" disabled={loading}>
              {loading ? "Signing In..." : "Sign In"}
            </button>
          </form>

          <p className="mt-8 text-center text-text-muted text-sm font-medium">
            Don't have an account? <a href="/customer/signup" className="text-primary font-bold hover:underline">Sign Up</a>
          </p>
        </div>
      </div>
    </div>
  );
}
