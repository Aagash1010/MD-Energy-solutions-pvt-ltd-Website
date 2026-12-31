export type Locale = "en" | "ta";

export const DEFAULT_LOCALE: Locale = "en";
export const SUPPORTED_LOCALES: Locale[] = ["en", "ta"];

/**
 * Editable placeholder brand & contact configuration.
 * Replace with database CompanySettings in Phase 05.
 */
export const siteConfig = {
  companyName:
    process.env.NEXT_PUBLIC_COMPANY_NAME ?? "MD Energy Solutions (Pvt) Ltd",
  tagline: "Clean Energy, Trusted Solutions.",
  phone: process.env.NEXT_PUBLIC_PHONE_NUMBER ?? "+94 77 000 0000",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "94770000000",
  email: "info@example.lk",
  address: "Colombo, Sri Lanka",
  businessHours: "Mon – Sat, 8:30 AM – 6:00 PM",
  /** Set true only after the client confirms free quotation offers. */
  freeQuoteLabelEnabled: false,
  get quoteCtaLabel() {
    return this.freeQuoteLabelEnabled
      ? "Get a Free Quotation"
      : "Request a Quotation";
  },
} as const;
