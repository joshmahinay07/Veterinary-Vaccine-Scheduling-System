import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-card">
      {/* Hero Section */}
      <nav className="max-w-6xl mx-auto px-6 py-6 flex justify-between items-center">
        <div className="flex items-center gap-2 font-bold text-xl">
          <span className="text-2xl">🐾</span>
          <span className="text-primary">VetCare</span>
        </div>
        <div className="flex gap-4 items-center">
           <Link href="/customer/login" className="text-sm font-semibold text-gray-700 hover:text-primary">Login</Link>
           <Link href="/customer/signup" className="btn btn-primary">Register My Pet</Link>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 pt-16 pb-24 text-center">
         <div className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wide uppercase bg-primary-light text-primary rounded-full">
            SMART VETERINARY CARE
         </div>
         <h1 className="text-5xl md:text-6xl font-bold text-text-main mb-8 leading-tight">
            Your pet's health, <br /><span className="text-primary italic">simplified.</span>
         </h1>
         <p className="max-w-2xl mx-auto text-lg text-text-muted mb-10">
            Access vaccination records, book appointments, and track your pet's wellness 
            from our easy-to-use owner portal.
         </p>

         <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/customer/signup" className="btn btn-primary btn-lg w-full sm:w-auto">Get Started 🐾</Link>
            <Link href="/login" className="btn btn-secondary btn-lg w-full sm:w-auto">Staff Portal 🏥</Link>
         </div>

         <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            <div className="p-6 border rounded-2xl hover:shadow-lg transition-shadow">
               <div className="text-2xl mb-3">📅</div>
               <h3 className="font-bold mb-2">Easy Scheduling</h3>
               <p className="text-sm text-text-muted">Book visits online and get instant confirmation.</p>
            </div>
            <div className="p-6 border rounded-2xl hover:shadow-lg transition-shadow">
               <div className="text-2xl mb-3">💉</div>
               <h3 className="font-bold mb-2">Vaccine Alerts</h3>
               <p className="text-sm text-text-muted">Never miss a booster with automatic reminders.</p>
            </div>
            <div className="p-6 border rounded-2xl hover:shadow-lg transition-shadow">
               <div className="text-2xl mb-3">📱</div>
               <h3 className="font-bold mb-2">Owner Dashboard</h3>
               <p className="text-sm text-text-muted">All your pets' digital records in one place.</p>
            </div>
         </div>
      </main>

      <footer className="border-t py-12 mt-12 bg-surface">
         <div className="max-w-6xl mx-auto px-6 text-center text-sm text-text-muted">
            &copy; 2024 VetCare — Smart Veterinary Vaccine Scheduling System
         </div>
      </footer>
    </div>
  );
}
