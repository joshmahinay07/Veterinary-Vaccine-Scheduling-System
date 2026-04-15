import { DM_Sans } from "next/font/google";
import { Toaster } from "react-hot-toast";
import "./globals.css";
import { ThemeProvider } from "../components/ThemeProvider";
import { FloatingThemeToggle } from "../components/FloatingThemeToggle";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export const metadata = {
  title: "VetCare — Smart Veterinary Vaccine Scheduling System",
  description:
    "Admin panel for managing pet health, vaccination records, appointments, and clinic workflows.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={dmSans.variable} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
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
                background: "var(--card)",
                color: "var(--text-main)",
                border: "1px solid var(--border)",
              },
              success: { iconTheme: { primary: "#1D9E75", secondary: "#fff" } },
              error: { iconTheme: { primary: "#e53e3e", secondary: "#fff" } },
            }}
          />
          <FloatingThemeToggle />
        </ThemeProvider>
      </body>
    </html>
  );
}
