import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { Toaster } from "react-hot-toast";

export const metadata: Metadata = {
  title: "PharmaFlow - Pharmacy Management System",
  description: "Professional pharmacy management software with AI voice assistant",
  icons: {
    icon: "/pharmacy-logo.svg",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-900 antialiased">
        {children}
        <Toaster position="top-right" />
      </body>
    </html>
  );
}
