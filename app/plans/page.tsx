"use client";

import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import AiCryptoManagementSection from "@/components/landing/AiCryptoManagementSection";

export default function PlansPage() {
  return (
    <div className="min-h-screen bg-[#0A0A0C] text-[#F5F2EA] flex flex-col font-sans selection:bg-[#D4AF37] selection:text-[#F5F2EA]">
      <Navbar />

      <main className="flex-1">
        <AiCryptoManagementSection />
      </main>

      <Footer />
    </div>
  );
}
