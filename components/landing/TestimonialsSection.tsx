"use client";

import Image from "next/image";

const REVIEWS = [
  {
    name: "David K. Sterling",
    role: "Private Equity Trader",
    quote:
      "Consistent automated yield payouts without delay. The platform stability and double-entry transaction ledgers offer complete peace of mind.",
    avatar: "/images/avatars/david.jpg",
  },
  {
    name: "Sarah L. Jenkins",
    role: "Crypto Wealth Manager",
    quote:
      "The 3-tier affiliate structure and automated downside protection are unmatched. Withdrawals settle directly to my wallet on schedule.",
    avatar: "/images/avatars/sarah.jpg",
  },
  {
    name: "Viktor Petrov",
    role: "Institutional Allocator",
    quote:
      "Transparent return cycles and real-time portfolio reporting make capital allocation effortless across multiple assets.",
    avatar: "/images/avatars/viktor.jpg",
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-24 sm:py-28 bg-white text-[#0B0B0D] border-b border-[#EAE8E1]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-xl mb-14">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#94741C] mb-3">
            Client Feedback
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0B0B0D]">
            Trusted by investors worldwide.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEWS.map((review, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-[#FAF9F6] border border-[#E7E5DF] p-8 flex flex-col justify-between space-y-8"
            >
              <p className="text-sm text-[#27272A] leading-relaxed">
                &ldquo;{review.quote}&rdquo;
              </p>

              <div className="flex items-center gap-3">
                <div className="relative w-9 h-9 rounded-full overflow-hidden border border-[#E7E5DF] shrink-0">
                  <Image
                    src={review.avatar}
                    alt={review.name}
                    fill
                    className="object-cover object-top"
                  />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-[#0B0B0D]">{review.name}</h4>
                  <p className="text-[11px] text-[#71717A]">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
