import { Brand } from "@/components/shared/brand";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { DemoModeNotice } from "@/components/shared/demo-mode-notice";
import {
  OnboardingStepper,
  Restart,
} from "@/features/onboarding/components/stepper";

export default function OnboardingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-dvh">
      <header className="border-b bg-card">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3 sm:px-8">
          <Brand href="/" />
          <div className="flex items-center gap-1 sm:gap-4">
            <Restart compact />
            <ThemeToggle />
          </div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-[960px] px-4 pt-7 pb-16 sm:px-8 sm:pt-10">
        <OnboardingStepper />
        <div className="my-6">
          <DemoModeNotice />
        </div>
        {children}
      </main>
    </div>
  );
}
