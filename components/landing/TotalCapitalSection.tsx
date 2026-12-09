"use client";

export default function TotalCapitalSection() {
  const metrics = [
    { label: "Total Escrowed Capital", value: "$256.4M+" },
    { label: "Active Investor Vaults", value: "124,500+" },
    { label: "Total Payouts Disbursed", value: "$48.2M+" },
    { label: "AI Engine Uptime", value: "99.98%" },
  ];

  return (
    <section id="capital" className="py-20 border-b border-[#1A1A1E] bg-[#0C0C0E]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-[#1E1E22]">
          {metrics.map((m) => (
            <div key={m.label} className="lg:px-8 first:lg:pl-0 last:lg:pr-0">
              <div className="text-2xl sm:text-3xl font-bold font-mono text-[#F4F3EF] tracking-tight">
                {m.value}
              </div>
              <div className="text-xs text-[#68676E] mt-1.5 font-medium">
                {m.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
