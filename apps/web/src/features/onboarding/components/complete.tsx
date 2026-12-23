"use client";
import Link from "next/link";
import { CircleCheckBig } from "lucide-react";
import { buttonVariants } from "@tradeflux/ui/components/button";
import { Card } from "@tradeflux/ui/components/card";
import { useDemo } from "../hooks/demo-state";
import { Restart } from "./stepper";

export function Complete() {
  const {
    draft: { completed, company, roles, preferences },
  } = useDemo();
  const ready = completed && company && roles && preferences;
  return (
    <Card className="items-center gap-5 border px-5 py-10 text-center ring-0 sm:p-12">
      {ready && (
        <span className="grid size-18 place-items-center rounded-full bg-success/10 text-success">
          <CircleCheckBig aria-hidden size={38} />
        </span>
      )}
      <h1 className="text-3xl font-semibold tracking-tight text-navy">
        {ready ? "Setup preview complete" : "No completed demo found"}
      </h1>
      {ready ? (
        <>
          <p className="max-w-lg text-base leading-relaxed wrap-anywhere text-muted-foreground">
            You finished the setup preview for{" "}
            <strong className="text-navy">{company.legalName}</strong>. No real
            account or organization was created.
          </p>
          <dl className="grid w-full max-w-md gap-4 rounded-lg bg-background p-5 text-left wrap-anywhere">
            {Object.entries({
              "Business roles": roles.join(", "),
              Location: company.city + ", " + company.country,
              "Trade preferences": [
                preferences.activity,
                preferences.currency,
                preferences.measurement,
              ].join(" · "),
            }).map(([key, value]) => (
              <div key={key}>
                <dt className="text-muted-foreground">{key}</dt>
                <dd className="mt-1 font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
        </>
      ) : (
        <p className="text-base text-muted-foreground">
          Refreshing clears your demo. Restart to try the onboarding flow.
        </p>
      )}
      <Link href="/" className={buttonVariants({ className: "h-12 px-6" })}>
        Return to homepage
      </Link>
      <Restart />
    </Card>
  );
}
