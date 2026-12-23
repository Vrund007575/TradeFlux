import { z } from "zod";
import { countries } from "countries-list";
import { email } from "@tradeflux/validation/auth";

export const roles = [
  "Importer",
  "Exporter",
  "Supplier",
  "Buyer",
  "Freight Forwarder",
  "Customs Broker",
  "Finance Manager",
] as const;
export const roleSchema = z.object({
  roles: z.array(z.enum(roles)).min(1, "Choose at least one business role."),
});
export type Role = (typeof roles)[number];

export const businessTypes = [
  "Sole Proprietorship",
  "Partnership",
  "Private Limited Company",
  "Public Limited Company",
  "LLP",
  "Corporation",
  "Other",
];
export const industries = [
  "Textile and Garments",
  "Agriculture",
  "Electronics",
  "Pharmaceuticals",
  "Machinery",
  "Automobile",
  "Chemicals",
  "Food and Beverages",
  "Technology",
  "Logistics",
  "Other",
];
export const countryNames = Object.values(countries)
  .map((c) => c.name)
  .sort();
export const dialCodes = Array.from(
  new Set(Object.values(countries).flatMap((c) => c.phone)),
)
  .filter(Boolean)
  .sort((a, b) => a - b)
  .map((code) => "+" + code);
export function defaultDialCode(country: string) {
  const code = Object.values(countries).find((c) => c.name === country)
    ?.phone[0];
  return code ? "+" + code : "";
}

const required = z.string().trim().min(1, "This field is required.");
const optional = z.string().trim();
const choice = (values: string[]) =>
  z
    .string()
    .refine((value) => values.includes(value), "Select a valid option.");
const country = choice(countryNames);
export const companySchema = z
  .object({
    legalName: required,
    tradingName: optional,
    businessType: choice(businessTypes),
    industry: choice(industries),
    website: optional.pipe(
      z.union([z.literal(""), z.httpUrl()], {
        error: "Use a website starting with https:// or http://.",
      }),
    ),
    year: optional.refine(
      (value) =>
        !value ||
        (/^\d{4}$/.test(value) &&
          Number(value) > 0 &&
          Number(value) <= new Date().getFullYear()),
      "Enter a four-digit year up to this year.",
    ),
    employees: optional.refine(
      (value) => !value || /^[1-9]\d*$/.test(value),
      "Enter a positive whole number.",
    ),
    country,
    state: required,
    city: required,
    postalCode: required,
    address1: required,
    address2: optional,
    businessEmail: email,
    callingCode: choice(dialCodes),
    phone: required.refine(
      (value) =>
        /^[0-9 ().-]+$/.test(value) && value.replace(/\D/g, "").length >= 4,
      "Enter a phone number without the calling code.",
    ),
    registration: optional,
    taxId: optional,
    tradeId: optional,
  })
  .refine(
    ({ callingCode, phone }) =>
      (callingCode + phone).replace(/\D/g, "").length <= 15,
    {
      path: ["phone"],
      message: "Use at most 15 digits including the calling code.",
    },
  );
export const activities = ["Import", "Export", "Both", "Trade Services"];
export const currencies = [
  "INR",
  "USD",
  "EUR",
  "GBP",
  "AED",
  "JPY",
  "CNY",
  "AUD",
  "CAD",
  "CHF",
  "SGD",
];
export const languages = [
  "English",
  "Arabic",
  "Bengali",
  "Chinese",
  "French",
  "German",
  "Hindi",
  "Japanese",
  "Portuguese",
  "Spanish",
  "Tamil",
];
export const volumes = ["0–10", "11–50", "51–100", "101–500", "501+"];
export const measurements = ["Metric", "Imperial"];
export const alerts = [
  "Email notifications",
  "Shipment alerts",
  "Payment reminders",
  "Document alerts",
  "Compliance alerts",
];
export const preferencesSchema = z.object({
  activity: choice(activities),
  imports: z.array(country),
  exports: z.array(country),
  currency: choice(currencies),
  language: choice(languages),
  timeZone: required.refine((value) => {
    try {
      return (
        (value === "UTC" || value.includes("/")) &&
        Boolean(new Intl.DateTimeFormat("en", { timeZone: value }))
      );
    } catch {
      return false;
    }
  }, "Select a valid time zone."),
  shipments: choice(volumes),
  measurement: choice(measurements),
  notifications: z.array(choice(alerts)),
});
export type Company = z.infer<typeof companySchema>;
export type Preferences = z.infer<typeof preferencesSchema>;
