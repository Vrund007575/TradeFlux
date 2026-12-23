import { CheckCircle2 } from "lucide-react";
import { Brand } from "@/components/shared/brand";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { ShippingIllustration } from "@/features/auth/components/shipping-illustration";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-dvh bg-card lg:grid-cols-[47%_53%]">
      <aside className="preview-aside relative hidden flex-col border-r px-[5vw] py-10 lg:flex">
        <Brand href="/" />
        <div className="relative m-auto w-full max-w-[540px] py-12">
          <h2 className="text-[clamp(2.4rem,3.6vw,3.65rem)] leading-[1.08] font-semibold tracking-[-.05em] text-navy">
            Global trade.
            <br />
            <span className="text-link">One workspace.</span>
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-muted-foreground">
            Bring your orders, shipping documents and payments together across
            borders.
          </p>
          <ShippingIllustration />
          <ul className="grid gap-3 text-[15px] font-medium text-secondary-foreground">
            {[
              "Organize import and export orders",
              "Follow shipments from port to port",
              "Keep invoices and documents together",
            ].map((text) => (
              <li key={text} className="flex items-center gap-3">
                <CheckCircle2 size={19} className="text-teal" aria-hidden />
                {text}
              </li>
            ))}
          </ul>
        </div>
      </aside>
      <div className="flex min-w-0 flex-col">
        <header className="flex items-center justify-between px-5 py-4 sm:px-10 lg:justify-end lg:pt-8">
          <div className="lg:hidden">
            <Brand href="/" />
          </div>
          <ThemeToggle />
        </header>
        <main className="flex flex-1 items-center justify-center px-5 pt-5 pb-12 sm:px-12 lg:pb-20">
          {children}
        </main>
      </div>
    </div>
  );
}
