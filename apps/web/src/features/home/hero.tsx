import { ArrowRight, Globe2 } from "lucide-react";
import { Container } from "@tradeflux/ui/components/container";
import { buttonVariants } from "@tradeflux/ui/components/button";
import { Overview } from "./overview";
import { PreviewDialog } from "./preview-dialog";

export function Hero() {
  return (
    <section className="hero relative isolate border-b">
      <Container className="relative grid items-center justify-items-center gap-12 py-12 sm:py-16 lg:grid-cols-[.96fr_1.04fr] lg:gap-7 lg:py-20 xl:gap-12">
        <div className="w-full text-center lg:text-left">
          <p className="inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-secondary px-3.5 py-1.5 text-[13px] font-medium text-link dark:border-blue-400/30">
            <Globe2 className="size-4" aria-hidden /> AI-powered trade
            management
          </p>
          <h1 className="mt-6 text-[clamp(2.25rem,10.1vw,4.5rem)] leading-[1.06] font-semibold tracking-[-.055em] text-navy lg:text-[clamp(3.6rem,5.25vw,4.5rem)]">
            Manage global
            <br /> trade with
            <br />{" "}
            <span className="text-primary dark:text-link">intelligence.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-[30rem] text-base leading-relaxed text-muted-foreground sm:text-lg lg:mx-0 xl:text-[19px]">
            Bring orders, documents, shipments, and payments together in one
            workspace for international trade.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 min-[480px]:flex-row lg:justify-start">
            <a
              className={buttonVariants({
                className: "h-12 gap-2 rounded-lg px-5 font-semibold shadow-sm",
              })}
              href="#features"
            >
              Explore Features <ArrowRight aria-hidden className="size-4.5" />
            </a>
            <PreviewDialog />
          </div>
        </div>
        <Overview />
      </Container>
    </section>
  );
}
