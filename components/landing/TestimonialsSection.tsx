"use client";

import { Star } from "lucide-react";
import Image from "next/image";

const REVIEWS = [
  {
    name: "David K. Sterling",
    role: "Private Equity Trader",
    rating: 5,
    quote: "AlphaAssets provides consistent automated yield payouts without delay. The platform stability and double-entry transaction ledgers offer complete peace of mind.",
    avatar: "/images/avatars/david.jpg",
    tag: "Verified Investor",
  },
  {
    name: "Sarah L. Jenkins",
    role: "Crypto Wealth Manager",
    rating: 5,
    quote: "The 3-tier affiliate program and automated AI crash protection make this platform unmatched. I've received instant withdrawals directly to my wallet.",
    avatar: "/images/avatars/sarah.jpg",
    tag: "Vault Owner",
  },
  {
    name: "Viktor Petrov",
    role: "Institutional Allocator",
    rating: 5,
    quote: "Exceptional platform performance. Transparent package return cycles and real-time compounding calculators make capital allocation seamless.",
    avatar: "/images/avatars/viktor.jpg",
    tag: "Executive Tier",
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-24 border-t border-[#25252E] bg-[#0A0A0C] text-[#F5F2EA]">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="mb-14 max-w-2xl">
          <p className="hm-section-label mb-4">
            <span>Verified Investor Feedback</span>
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.035em] text-[#F5F2EA] leading-[1.08]">
            Trusted by traders,{" "}
            <span className="font-serif italic font-semibold hm-gradient-text">institutions &amp; allocators.</span>
          </h2>
          <p className="text-base sm:text-lg text-[#A8A49B] mt-4 leading-relaxed font-normal">
            Direct feedback from active platform members and global institutional wealth managers.
          </p>
        </div>

        {/* 3 Luxury Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEWS.map((review, idx) => (
            <div
              key={idx}
              className="bg-[#111115] border border-[#25252E] hover:border-[#D4AF37]/40 rounded-[16px] p-7 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-1 text-[#D4AF37]">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-[11px] font-mono font-semibold text-[#F2D06B] bg-[#D4AF37]/10 px-2.5 py-0.5 rounded-full border border-[#D4AF37]/25">
                    {review.tag}
                  </span>
                </div>

                <p className="text-sm text-[#D6D2C9] leading-relaxed mb-6 font-normal">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-[#25252E] flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-full overflow-hidden border border-[#D4AF37]/40 shrink-0 bg-[#1C1C24]">
                  <Image
                    src={review.avatar}
                    alt={review.name}
                    fill
                    className="object-cover object-top"
                  />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#F5F2EA]">
                    {review.name}
                  </h4>
                  <p className="text-[11px] text-[#A8A49B] font-medium">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
