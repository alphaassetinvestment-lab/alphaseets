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
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white hover:bg-[#F7F7F5] text-[#0E0E10] font-semibold text-xs transition-colors border border-[#E5E5E0] cursor-pointer"
        >
          <span className="text-sm leading-none">{currentLang.flag}</span>
          <span className="uppercase text-[11px] font-bold">{currentLang.code}</span>
          <ChevronDown className={`w-3 h-3 text-[#7A7A82] transition-transform ${isOpen ? "rotate-180" : ""}`} />
        </button>
      )}

      {variant === "minimal" && (
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-label="Select Language"
          className="flex items-center justify-center w-8 h-8 rounded-lg bg-white hover:bg-[#F7F7F5] text-[#0E0E10] border border-[#E5E5E0] transition-colors cursor-pointer"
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
          className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/15 text-white font-medium text-xs transition-colors cursor-pointer"
        >
          <Globe className="w-3.5 h-3.5 text-[#C9A227]" />
          <span className="text-sm leading-none">{currentLang.flag}</span>
          <span>{currentLang.nativeName}</span>
          <ChevronDown className={`w-3 h-3 text-[#C9A227] ml-1 transition-transform ${isOpen ? "rotate-180" : ""}`} />
        </button>
      )}

      {variant === "default" && (
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-label="Select Language"
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white hover:bg-[#F7F7F5] border border-[#E5E5E0] text-[#0E0E10] font-semibold text-xs transition-colors cursor-pointer"
        >
          <span className="text-sm leading-none">{currentLang.flag}</span>
          <span className="text-[12px] font-medium">{currentLang.nativeName}</span>
          <ChevronDown className={`w-3.5 h-3.5 text-[#7A7A82] transition-transform ${isOpen ? "rotate-180" : ""}`} />
        </button>
      )}

      {isOpen && (
        <div
          className={`absolute z-50 w-48 rounded-xl bg-white p-1.5 shadow-xl border border-[#E5E5E0] transition-all ${
            dropDirection === "up" ? "bottom-full mb-2 left-0" : "top-full mt-2 right-0"
          }`}
        >
          <div className="px-2.5 py-1 text-[10px] font-mono font-bold uppercase tracking-wider text-[#7A7A82] border-b border-[#EFEFEB] mb-1">
            Language
          </div>
          <div className="space-y-0.5">
            {SUPPORTED_LANGUAGES.map((lang) => {
              const isSelected = lang.code === language;
              return (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => handleSelect(lang)}
                  className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-left text-xs transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-[#FBF7E9] text-[#0E0E10] font-semibold"
                      : "text-[#4A4A52] hover:bg-[#F7F7F5] hover:text-[#0E0E10]"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="text-base leading-none">{lang.flag}</span>
                    <div>
                      <span className="block text-[13px] leading-tight font-medium">{lang.nativeName}</span>
                      <span className="block text-[10px] text-[#7A7A82]">{lang.name}</span>
                    </div>
                  </div>
                  {isSelected && <Check className="w-3.5 h-3.5 text-[#C9A227]" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
