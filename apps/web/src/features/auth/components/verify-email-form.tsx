"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { codeSchema } from "@tradeflux/validation/auth";
import { OTPInput, REGEXP_ONLY_DIGITS } from "input-otp";
import { toast } from "sonner";
import {
  FormField,
  SubmitButton,
  validity,
} from "@/components/shared/form-fields";
import { useDemo } from "@/features/onboarding/hooks/demo-state";
import { AuthContent } from "./auth-content";
import { demoCode, exampleEmail, previewService } from "../services/preview";
import { useCountdown } from "../hooks/use-countdown";

export function VerifyEmailForm() {
  const router = useRouter();
  const { draft } = useDemo();
  const email = draft.profile?.email ?? exampleEmail;
  const { remaining, restart } = useCountdown();
  const [sending, setSending] = useState(false);
  const {
    control,
    reset,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(codeSchema),
    defaultValues: { code: "" },
  });
  async function resend() {
    setSending(true);
    await previewService.resendVerificationCode({ email });
    reset();
    restart();
    setSending(false);
    toast("Demo code refreshed. No email was sent.");
  }
  return (
    <AuthContent
      title="Verify your email"
      description={
        <>
          Preview verification for{" "}
          <strong className="wrap-anywhere">
            {email.slice(0, 1)}•••@{email.split("@")[1]}
          </strong>
          . No email was sent.
        </>
      }
      back="/signup"
      backLabel="Back to signup"
    >
      <form
        noValidate
        method="dialog"
        className="grid gap-5"
        onSubmit={handleSubmit(async (data) => {
          const result = await previewService.verifyEmail({ ...data, email });
          if (result.outcome !== "preview") {
            setError(
              "code",
              {
                message:
                  result.outcome === "expired"
                    ? "This demo code has expired. Use the displayed demo code."
                    : "Incorrect demo code. Try again.",
              },
              { shouldFocus: true },
            );
            return;
          }
          reset();
          toast.success(
            "Verification preview complete. No email was verified.",
          );
          router.push("/onboarding/role");
        })}
      >
        <div className="text-sm text-muted-foreground">
          Demo code{" "}
          <strong className="tracking-wider text-navy">{demoCode}</strong> · Try{" "}
          <strong>000000</strong> for an expired code.
        </div>
        <FormField
          name="code"
          label="Six-digit verification code"
          error={errors.code?.message}
        >
          <Controller
            control={control}
            name="code"
            render={({ field }) => (
              <OTPInput
                {...field}
                id="code"
                maxLength={6}
                inputMode="numeric"
                autoComplete="one-time-code"
                pattern={REGEXP_ONLY_DIGITS}
                pasteTransformer={(text) => text.replace(/\D/g, "")}
                pushPasswordManagerStrategy="none"
                containerClassName="grid! grid-cols-6 gap-1.5 sm:gap-3"
                {...validity("code", errors.code?.message)}
                render={({ slots }) => (
                  <>
                    {slots.map(({ char, isActive }, index) => (
                      <span
                        key={index}
                        aria-hidden
                        className={
                          "grid h-13 min-w-0 place-items-center rounded-lg border text-2xl font-semibold " +
                          (isActive
                            ? "border-link ring-2 ring-link/25"
                            : "border-input")
                        }
                      >
                        {char}
                      </span>
                    ))}
                  </>
                )}
              />
            )}
          />
        </FormField>
        <SubmitButton busy={isSubmitting}>Verify email</SubmitButton>
        <div className="flex flex-wrap items-center justify-between gap-x-4 text-sm">
          <button
            type="button"
            disabled={remaining > 0 || sending || isSubmitting}
            className="preview-link min-h-11 disabled:text-muted-foreground"
            onClick={resend}
          >
            {sending ? "Refreshing…" : "Resend code"}
            {remaining > 0 && " (" + remaining + "s)"}
          </button>
          <Link className="preview-link py-3" href="/signup">
            Change email
          </Link>
        </div>
      </form>
    </AuthContent>
  );
}
