import { Info } from "lucide-react";
export function DemoModeNotice() {
  return (
    <p className="flex items-start gap-2.5 rounded-lg border border-blue-500/15 bg-secondary px-3.5 py-3 text-[13px] leading-5 text-secondary-foreground">
      <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-link" />
      <span>
        <strong className="font-semibold text-link">Frontend demo.</strong> Use
        synthetic information only. Nothing is sent or saved to an account.
      </span>
    </p>
  );
}
