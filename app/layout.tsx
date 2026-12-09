import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "AlphaAssets — Private Digital Asset Custody & Wealth Management",
  description: "Structured digital asset portfolios, collateralized credit facilities, and automated downside protection on non-custodial smart contract escrow.",
};

import { LanguageProvider } from "@/lib/i18n/LanguageContext";
import GoogleTranslateBridge from "@/components/common/GoogleTranslateBridge";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Manrope:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className="min-h-full flex flex-col font-sans antialiased text-[#F4F3EF] bg-[#09090B]"
        suppressHydrationWarning
      >
        <LanguageProvider>
          <GoogleTranslateBridge />
          {children}
        </LanguageProvider>

        {/* Tawk.to Live Chat Widget */}
        <Script id="tawk-to-script" strategy="afterInteractive">
          {`
            var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
            (function(){
            var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
            s1.async=true;
            s1.src='https://embed.tawk.to/6b19b2c0f0ea2143cbfb689b/1k9e64g45';
            s1.charset='UTF-8';
            s1.setAttribute('crossorigin','*');
            s0.parentNode.insertBefore(s1,s0);
            })();
          `}
        </Script>
      </body>
    </html>
  );
}
