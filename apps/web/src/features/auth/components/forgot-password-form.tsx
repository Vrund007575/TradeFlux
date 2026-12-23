"use client";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { recoverySchema } from "@tradeflux/validation/auth";
import { toast } from "sonner";
import { TextField, SubmitButton } from "@/components/shared/form-fields";
import { AuthContent, Success } from "./auth-content";
import { previewService } from "../services/preview";

export function ForgotPasswordForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm({ resolver: zodResolver(recoverySchema) });
  return (
    <AuthContent
      title="Forgot password?"
      description="Enter your email to preview the password recovery process."
      back="/login"
      backLabel="Back to login"
    >
      <form
        noValidate
        method="dialog"
        className="grid gap-5"
        onSubmit={handleSubmit(async (data) => {
          await previewService.requestPasswordReset(data);
          if (isSubmitSuccessful)
            toast("Resend preview complete. No email was sent.");
        })}
      >
        <TextField
          label="Email address"
          type="email"
          autoComplete="email"
          placeholder="you@example.test"
          error={errors.email?.message}
          {...register("email")}
        />
        {isSubmitSuccessful && (
          <Success>
            If an account exists, recovery instructions would be sent to that
            address. This demo sends no email.
          </Success>
        )}
        <SubmitButton busy={isSubmitting}>
          {isSubmitSuccessful ? "Resend reset link" : "Send reset link"}
        </SubmitButton>
        {isSubmitSuccessful && (
          <Link
            href="/reset-password"
            className="preview-link text-center text-sm"
          >
            Open reset preview
          </Link>
        )}
      </form>
    </AuthContent>
  );
}
