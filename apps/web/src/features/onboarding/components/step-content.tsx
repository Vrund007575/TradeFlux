import { ArrowLeft, type LucideIcon } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { SubmitButton } from "@/components/shared/form-fields";
import { useDemo } from "../hooks/demo-state";
import { Card } from "@tradeflux/ui/components/card";

export function StepHeading({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="mt-8 mb-6">
      <h1 className="text-[1.7rem] leading-tight font-semibold tracking-[-.04em] text-navy sm:text-[2rem]">
        {title}
      </h1>
      <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
        {description}
      </p>
    </div>
  );
}
export function Section({
  title,
  id,
  icon: Icon,
  children,
}: {
  title: string;
  id: string;
  icon: LucideIcon;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={id + "-heading"}>
      <Card className="gap-5 border p-4 ring-0 sm:p-7">
        <h2
          id={id + "-heading"}
          className="flex items-center gap-3 text-lg font-semibold tracking-tight text-navy"
        >
          <Icon className="size-5 text-link" aria-hidden />
          {title}
        </h2>
        <div className="form-grid">{children}</div>
      </Card>
    </section>
  );
}
export function StepActions({
  back,
  busy = false,
  label = "Continue",
}: {
  back: string;
  busy?: boolean;
  label?: string;
}) {
  const { update } = useDemo();
  return (
    <div className="mt-7 flex items-center justify-between gap-2 border-t pt-6">
      <Link
        href={back}
        onClick={() => update({ editing: false })}
        className="inline-flex min-h-12 items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-link"
      >
        <ArrowLeft size={17} aria-hidden />
        Back
      </Link>
      <SubmitButton busy={busy} className="w-auto px-4 text-sm sm:px-6">
        {label}
      </SubmitButton>
    </div>
  );
}
