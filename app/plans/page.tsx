"use client";

import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import AiCryptoManagementSection from "@/components/landing/AiCryptoManagementSection";

export default function PlansPage() {
  return (
    <div className="min-h-screen bg-[#F7F7F5] text-[#0E0E10] flex flex-col font-sans selection:bg-[#D4AF37] selection:text-[#0E0E10]">
      <Navbar />

      <main className="flex-1">
        <AiCryptoManagementSection />
      </main>

      <Footer />
    </div>
  );
}
