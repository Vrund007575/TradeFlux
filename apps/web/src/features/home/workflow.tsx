import { Container } from "@tradeflux/ui/components/container";

const steps = [
  "Create and manage trade orders",
  "Upload and verify documents",
  "Track shipments and payments",
];
export function Workflow() {
  return (
    <>
      <section
        id="how-it-works"
        aria-labelledby="workflow-title"
        className="border-y"
      >
        <Container className="py-16 sm:py-20">
          <h2
            id="workflow-title"
            className="text-center text-3xl font-semibold tracking-[-.04em] text-navy sm:text-4xl"
          >
            How it works
          </h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            {steps.map((step, index) => (
              <li
                className="relative flex items-center gap-4 md:flex-col md:text-center"
                key={step}
              >
                {index < 2 && (
                  <span
                    className="absolute top-6 left-[calc(50%+2.5rem)] hidden w-[calc(100%-3rem)] border-t border-dashed border-input md:block"
                    aria-hidden
                  />
                )}
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-primary font-semibold text-primary-foreground">
                  {index + 1}
                </span>
                <h3 className="text-lg font-semibold tracking-tight">{step}</h3>
              </li>
            ))}
          </ol>
        </Container>
      </section>
      <section id="about" aria-labelledby="about-title" className="bg-card">
        <Container className="max-w-3xl py-16 text-center sm:py-20">
          <h2
            id="about-title"
            className="text-3xl font-semibold tracking-[-.04em] text-navy sm:text-4xl"
          >
            About TradeFlux
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            TradeFlux is a platform in development for importers, exporters, and
            their logistics and finance partners. This preview uses demo data to
            show how teams could work together on a trade from order to payment.
          </p>
        </Container>
      </section>
    </>
  );
}
