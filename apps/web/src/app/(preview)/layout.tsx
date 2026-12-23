import type { Metadata } from "next";
import { DemoProvider } from "@/features/onboarding/hooks/demo-state";
import "@/styles/preview.css";
export const metadata: Metadata = {
  robots: { index: false, follow: false },
  alternates: null,
  title: { template: "%s | TradeFlux", default: "TradeFlux preview" },
  description:
    "Explore the TradeFlux registration and company setup preview with synthetic data.",
};
export default function PreviewLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DemoProvider>{children}</DemoProvider>;
}
