"use client";
import { I18nextProvider } from "react-i18next";
import { useEffect, useState } from "react";
import i18n from "@/i18n/config";

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    
    const handleLanguageChange = (lng: string) => {
      // Check if language is Arabic (ar = Saudi Arabia/Arabic)
      const isRtl = lng === "ar" || lng === "he";
      document.documentElement.dir = isRtl ? "rtl" : "ltr";
      document.documentElement.lang = lng;
    };

    // Initialize
    handleLanguageChange(i18n.language);

    // Listen for changes
    i18n.on("languageChanged", handleLanguageChange);

    return () => {
      i18n.off("languageChanged", handleLanguageChange);
    };
  }, []);

  if (!mounted) {
    // Return children to avoid layout shift, but suppress hydration warning in RootLayout
    return <>{children}</>;
  }

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
}