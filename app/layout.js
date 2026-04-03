import { DM_Sans } from "next/font/google";
import { Toaster } from "react-hot-toast";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata = {
  title: "VetSchedule — Smart Veterinary Vaccine Scheduling System",
  description:
    "Admin panel for managing pet health, vaccination records, appointments, and clinic workflows.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={dmSans.variable}>
      <body suppressHydrationWarning>
        {children}
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "13.5px",
              borderRadius: "10px",
              padding: "12px 16px",
            },
            success: { iconTheme: { primary: "#1D9E75", secondary: "#fff" } },
            error: { iconTheme: { primary: "#e53e3e", secondary: "#fff" } },
          }}
        />
      </body>
    </html>
  );
}
