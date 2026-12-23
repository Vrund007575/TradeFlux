"use client";
import { usePathname } from "next/navigation";
import { Check, RotateCcw } from "lucide-react";
import { useDemo } from "../hooks/demo-state";
const steps = [
  "Business Role",
  "Company Details",
  "Preferences",
  "Review",
  "Completion",
];
const paths = ["role", "company", "preferences", "review", "complete"];
export function Restart({ compact = false }: { compact?: boolean }) {
  const { restart } = useDemo();
  return (
    <a
      href="/signup"
      onClick={restart}
      className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-lg text-sm font-medium text-muted-foreground hover:text-link"
      aria-label="Restart demo"
    >
      <RotateCcw aria-hidden size={17} />
      <span className={compact ? "max-sm:sr-only" : ""}>Restart demo</span>
    </a>
  );
}
export function OnboardingStepper() {
  const path = usePathname();
  const active = paths.indexOf(path.split("/").at(-1) ?? "");
  return (
    <nav aria-label="Company setup progress">
      <p className="mb-3 flex justify-between text-sm font-medium text-link sm:hidden">
        <span>Step {active + 1} of 5</span>
        {steps[active]}
      </p>
      <ol className="flex justify-between">
        {steps.map((label, index) => (
          <li
            key={label}
            aria-current={active === index ? "step" : undefined}
            className="relative flex flex-1 flex-col items-center gap-2 text-center"
          >
            {index > 0 && (
              <div
                className={
                  "absolute top-4 right-1/2 h-0.5 w-full " +
                  (index <= active ? "bg-primary" : "bg-border")
                }
              />
            )}
            <span
              className={
                "relative z-10 grid size-8 place-items-center rounded-full text-sm font-semibold ring-4 ring-background " +
                (index <= active
                  ? "bg-primary text-white"
                  : "border bg-card text-muted-foreground")
              }
            >
              {index < active ? <Check size={17} aria-hidden /> : index + 1}
            </span>
            <span
              className={
                "max-sm:sr-only sm:text-sm sm:font-medium " +
                (index === active ? "text-link" : "text-muted-foreground")
              }
            >
              {label}
            </span>
          </li>
        ))}
      </ol>
    </nav>
  );
}
