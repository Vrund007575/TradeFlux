import {
  BriefcaseBusiness,
  ScanText,
  Ship,
  ShieldCheck,
  Building2,
  Wallet,
} from "lucide-react";
import { Card } from "@tradeflux/ui/components/card";
import { Container } from "@tradeflux/ui/components/container";

const features = [
  {
    title: "Trade Management",
    icon: BriefcaseBusiness,
    description:
      "Organize purchase orders, products, and trading partners for each import or export.",
  },
  {
    title: "AI Document Assistant",
    icon: ScanText,
    description:
      "Extract key details from invoices and packing lists, then review discrepancies.",
  },
  {
    title: "Shipment Tracking",
    icon: Ship,
    description:
      "Follow each shipment from its port of origin to the final delivery.",
  },
  {
    title: "Trade Compliance",
    icon: ShieldCheck,
    description:
      "Keep track of required documents and customs checks for each trade route.",
  },
  {
    title: "Business Verification",
    icon: Building2,
    description:
      "Review buyer and supplier details before confirming a new order.",
  },
  {
    title: "Payment Management",
    icon: Wallet,
    description:
      "Match invoices to orders and see which payments are due or overdue.",
  },
];

export function Features() {
  return (
    <section id="features" aria-labelledby="features-title" className="bg-card">
      <Container className="py-16">
        <p className="text-center text-xs font-semibold tracking-[.16em] text-link uppercase">
          Platform features
        </p>
        <h2
          id="features-title"
          className="mt-3 text-center text-3xl font-semibold tracking-[-.04em] text-navy sm:text-[2.5rem] sm:leading-tight"
        >
          One platform for global trade
        </h2>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ title, icon: Icon, description }) => (
            <li key={title}>
              <Card className="h-full gap-0 border p-6 ring-0 sm:p-7">
                <span className="mb-5 grid size-12 place-items-center rounded-lg bg-secondary text-link">
                  <Icon aria-hidden size={24} strokeWidth={1.8} />
                </span>
                <h3 className="text-xl font-semibold tracking-tight text-navy">
                  {title}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-muted-foreground">
                  {description}
                </p>
              </Card>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
