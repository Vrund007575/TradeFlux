import Link from "next/link";
import { ArrowLeft, CircleCheck } from "lucide-react";
import { DemoModeNotice } from "@/components/shared/demo-mode-notice";
import type { ReactNode } from "react";

export function AuthContent({
  title,
  description,
  children,
  back = "/",
  backLabel = "Back to homepage",
}: {
  title: string;
  description: ReactNode;
  children: ReactNode;
  back?: string;
  backLabel?: string;
}) {
  return (
    <div className="w-full max-w-[440px]">
      <h1 className="text-[2rem] leading-tight font-semibold tracking-[-.045em] text-navy sm:text-4xl">
        {title}
      </h1>
      <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
        {description}
      </p>
      <div className="mt-5">
        <DemoModeNotice />
      </div>
      <div className="my-6">{children}</div>
      <div className="border-t pt-3 text-center">
        <Link
          href={back}
          className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted-foreground hover:text-link"
        >
          <ArrowLeft size={16} aria-hidden />
          {backLabel}
        </Link>
      </div>
    </div>
  );
}
export function Success({ children }: { children: ReactNode }) {
  return (
    <div
      role="status"
      className="flex gap-3 rounded-lg bg-success/10 p-4 text-sm leading-relaxed text-success"
    >
      <CircleCheck className="size-5 shrink-0" aria-hidden />
      <div>{children}</div>
    </div>
  );
}
