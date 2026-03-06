const NUMBERING_SYSTEMS: Record<string, string> = {
  hi: "deva", // Hindi -> Devanagari (०, १, २...)
  ar: "arab", // Arabic -> Eastern Arabic (٠, ١, ٢...)
  he: "latn", // Hebrew -> Standard 0-9
  ru: "latn", // Russian -> Standard 0-9
  ka: "latn", // Georgian -> Standard 0-9
  en: "latn", // English -> Standard 0-9
};
  
// Formats a mathematical number (1000 -> 1,000)
 
export const formatNumber = (
  value: number | string,
  locale: string = "en-US",
  options?: Intl.NumberFormatOptions
) => {
  const num = Number(value);

  // Safety Check: If value is not a valid number (e.g. "18-24"), 
  if (isNaN(num)) {
    return localizeString(value.toString(), locale);
  }

  // Get base language (e.g. "hi-IN" -> "hi")
  const baseLang = locale.toLowerCase().split("-")[0];
  const numberingSystem = NUMBERING_SYSTEMS[baseLang] || "latn";

  return new Intl.NumberFormat(locale, {
    numberingSystem,
    ...options,
  }).format(num);
};

//  Localizes digits inside a text string (e.g. "Age 18-24" -> "Age १८-२४")
 
export const localizeString = (str: string, locale: string): string => {
  if (!str) return "";

  const baseLang = locale.toLowerCase().split("-")[0];
  const numberingSystem = NUMBERING_SYSTEMS[baseLang];

  // If numbering system is standard (latn) or unknown, return string as-is
  if (!numberingSystem || numberingSystem === "latn") {
    return str;
  }

  // Replace all digit sequences (\d+) with the localized version
  return str.replace(/\d+/g, (match) => {
    return new Intl.NumberFormat(locale, {
      numberingSystem,
      useGrouping: false, 
    }).format(Number(match));
  });
};