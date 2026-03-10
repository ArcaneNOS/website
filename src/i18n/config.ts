export const locales = ["en", "fr", "it", "es", "de", "ru", "pl", "cs"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const localeNames: Record<Locale, string> = {
  en: "English",
  fr: "Français",
  it: "Italiano",
  es: "Español",
  de: "Deutsch",
  ru: "Русский",
  pl: "Polski",
  cs: "Čeština",
};
