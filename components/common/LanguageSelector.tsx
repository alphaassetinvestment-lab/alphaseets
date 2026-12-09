"use client";

import React, { useState, useRef, useEffect } from "react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { SUPPORTED_LANGUAGES, LanguageOption } from "@/lib/i18n/translations";
import { Globe, ChevronDown, Check } from "lucide-react";

interface LanguageSelectorProps {
  variant?: "default" | "compact" | "minimal" | "footer";
  className?: string;
  dropDirection?: "up" | "down";
}

export default function LanguageSelector({
  variant = "default",
  className = "",
  dropDirection = "down",
}: LanguageSelectorProps) {
  const { language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentLang =
    SUPPORTED_LANGUAGES.find((l) => l.code === language) || SUPPORTED_LANGUAGES[0];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (lang: LanguageOption) => {
    setLanguage(lang.code);
    setIsOpen(false);
  };

  return (
    <div className={`relative inline-block text-left ${className}`} ref={dropdownRef}>
      {variant === "compact" && (
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-label="Select Language"
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-[8px] bg-[#141419] hover:bg-[#1C1C24] text-[#F5F2EA] font-semibold text-xs transition-all border border-[#2A2A35] hover:border-[#D4AF37]/40 cursor-pointer"
        >
          <span className="text-sm leading-none">{currentLang.flag}</span>
          <span className="uppercase text-[11px] font-bold text-[#F5F2EA]">{currentLang.code}</span>
          <ChevronDown className={`w-3 h-3 text-[#A8A49B] transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
        </button>
      )}

      {variant === "minimal" && (
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-label="Select Language"
          className="flex items-center justify-center w-8 h-8 rounded-[8px] bg-[#141419] hover:bg-[#1C1C24] text-[#F5F2EA] border border-[#2A2A35] hover:border-[#D4AF37]/40 transition-all cursor-pointer"
        >
          <span className="text-base leading-none">{currentLang.flag}</span>
        </button>
      )}

      {variant === "footer" && (
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-label="Select Language"
          className="flex items-center gap-2 px-3.5 py-2 rounded-[8px] bg-[#141419] hover:bg-[#1C1C24] border border-[#D4AF37]/25 hover:border-[#D4AF37]/50 text-[#F5F2EA] font-medium text-xs transition-all cursor-pointer"
        >
          <Globe className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span className="text-sm leading-none">{currentLang.flag}</span>
          <span>{currentLang.nativeName}</span>
          <ChevronDown className={`w-3 h-3 text-[#D4AF37] ml-1 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
        </button>
      )}

      {variant === "default" && (
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-label="Select Language"
          className="flex items-center gap-2 px-3 py-1.5 rounded-[8px] bg-[#141419] hover:bg-[#1C1C24] border border-[#2A2A35] hover:border-[#D4AF37]/40 text-[#F5F2EA] font-semibold text-xs transition-all cursor-pointer group"
        >
          <span className="text-sm leading-none">{currentLang.flag}</span>
          <span className="text-[12px] text-[#F5F2EA] font-medium">{currentLang.nativeName}</span>
          <ChevronDown className={`w-3.5 h-3.5 text-[#A8A49B] group-hover:text-[#D4AF37] transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
        </button>
      )}

      {isOpen && (
        <div
          className={`absolute z-50 w-48 rounded-[12px] bg-[#111115] p-1.5 shadow-2xl border border-[#D4AF37]/25 transition-all animate-in fade-in-50 zoom-in-95 ${
            dropDirection === "up" ? "bottom-full mb-2 left-0" : "top-full mt-2 right-0 md:right-0 left-auto"
          }`}
        >
          <div className="px-2.5 py-1 text-[10px] font-mono font-bold uppercase tracking-wider text-[#D4AF37] border-b border-[#25252E] mb-1">
            Language / Idioma
          </div>
          <div className="space-y-0.5">
            {SUPPORTED_LANGUAGES.map((lang) => {
              const isSelected = lang.code === language;
              return (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => handleSelect(lang)}
                  className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-[8px] text-left text-xs transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-[#D4AF37]/15 text-[#F2D06B] font-bold"
                      : "text-[#A8A49B] hover:bg-[#1C1C24] hover:text-[#F5F2EA]"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="text-base leading-none">{lang.flag}</span>
                    <div>
                      <span className="block text-[13px] leading-tight font-medium">
                        {lang.nativeName}
                      </span>
                      <span className="block text-[10px] text-[#6F6C65]">{lang.name}</span>
                    </div>
                  </div>
                  {isSelected && <Check className="w-3.5 h-3.5 text-[#D4AF37] font-bold" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
