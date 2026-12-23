"use client";
import { useState } from "react";
import Link from "next/link";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { resetSchema } from "@tradeflux/validation/auth";
import { SelectField, SubmitButton } from "@/components/shared/form-fields";
import { PasswordInput } from "./password-input";
import { PasswordStrengthIndicator } from "./password-strength";
import { AuthContent, Success } from "./auth-content";
import { previewService } from "../services/preview";

export function ResetPasswordForm() {
  const [state, setState] = useState("Valid link");
  const {
    control,
    register,
    reset,
    handleSubmit,
    resetField,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm({ resolver: zodResolver(resetSchema) });
  const password = useWatch({ control, name: "password", defaultValue: "" });
  return (
    <AuthContent
      title="Reset password"
      description="Try a new passphrase with a sample reset request."
      back="/login"
      backLabel="Back to login"
    >
      <SelectField
        name="scenario"
        label="Preview scenario"
        value={state}
        disabled={isSubmitting}
        onChange={(event) => {
          setState(event.target.value);
          reset();
        }}
        options={["Valid link", "Expired link", "Invalid link"]}
      />
      <div className="mt-5">
        {state !== "Valid link" ? (
          <div role="alert" className="text-sm">
            <p className="mb-3 text-destructive">
              {state || "Select a scenario"}. A valid link is needed to
              continue.
            </p>
            <Link className="preview-link" href="/forgot-password">
              Request a new link
            </Link>
          </div>
        ) : isSubmitSuccessful ? (
          <Success>
            Reset preview complete. No real password was changed.
          </Success>
        ) : (
          <form
            method="dialog"
            noValidate
            className="grid gap-5"
            onSubmit={handleSubmit(async ({ password }) => {
              await previewService.resetPassword({ password });
              resetField("password", { defaultValue: "" });
              resetField("confirm", { defaultValue: "" });
            })}
          >
            <div>
              <PasswordInput
                label="New password"
                aria-describedby={
                  errors.password ? "password-error strength" : "strength"
                }
                error={errors.password?.message}
                {...register("password", { deps: "confirm" })}
              />
              <PasswordStrengthIndicator password={password} />
            </div>
            <PasswordInput
              label="Confirm new password"
              error={errors.confirm?.message}
              {...register("confirm")}
            />
            <SubmitButton busy={isSubmitting}>Reset password</SubmitButton>
          </form>
        )}
      </div>
    </AuthContent>
  );
}
