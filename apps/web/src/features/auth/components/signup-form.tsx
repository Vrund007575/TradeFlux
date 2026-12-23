"use client";
import { useForm, useWatch } from "react-hook-form";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { signupSchema, type Signup } from "@tradeflux/validation/auth";
import {
  TextField,
  CheckField,
  SubmitButton,
} from "@/components/shared/form-fields";
import { useDemo } from "@/features/onboarding/hooks/demo-state";
import { AuthContent, Success } from "./auth-content";
import { PasswordInput } from "./password-input";
import { PasswordStrengthIndicator } from "./password-strength";
import { previewService } from "../services/preview";
import { buttonVariants } from "@tradeflux/ui/components/button";

export function SignupForm() {
  const { draft, update } = useDemo();
  const {
    register,
    control,
    handleSubmit,
    resetField,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<Signup>({
    resolver: zodResolver(signupSchema),
    defaultValues: { ...draft.profile, terms: false },
  });
  const password = useWatch({ control, name: "password", defaultValue: "" });
  return (
    <AuthContent
      title="Create your account"
      description="Start your TradeFlux registration preview."
    >
      {isSubmitSuccessful ? (
        <div className="grid gap-5">
          <Success>
            Registration form checked. No account was created. Try the email
            verification preview next.
          </Success>
          <Link
            className={buttonVariants({ className: "h-12" })}
            href="/verify-email"
          >
            Continue to verification
          </Link>
        </div>
      ) : (
        <form
          noValidate
          method="dialog"
          className="grid gap-4"
          onSubmit={handleSubmit(
            async ({ firstName, lastName, email, password, terms }) => {
              await previewService.signUp({
                firstName,
                lastName,
                email,
                password,
                terms,
              });
              update({ profile: { firstName, lastName, email } });
              resetField("password", { defaultValue: "" });
              resetField("confirm", { defaultValue: "" });
            },
          )}
        >
          <div className="grid gap-4 min-[420px]:grid-cols-2">
            <TextField
              label="First name"
              autoComplete="given-name"
              error={errors.firstName?.message}
              {...register("firstName")}
            />
            <TextField
              label="Last name"
              autoComplete="family-name"
              error={errors.lastName?.message}
              {...register("lastName")}
            />
          </div>
          <TextField
            label="Work email address"
            type="email"
            autoComplete="email"
            placeholder="you@example.test"
            error={errors.email?.message}
            {...register("email")}
          />
          <div>
            <PasswordInput
              label="Password"
              aria-describedby={
                errors.password ? "password-error strength" : "strength"
              }
              error={errors.password?.message}
              {...register("password", { deps: "confirm" })}
            />
            <PasswordStrengthIndicator password={password} />
          </div>
          <PasswordInput
            label="Confirm password"
            error={errors.confirm?.message}
            {...register("confirm")}
          />
          <CheckField
            label="I accept the demo terms and conditions and will use fictional data only."
            error={errors.terms?.message}
            {...register("terms")}
          />
          <SubmitButton busy={isSubmitting}>Create account</SubmitButton>
        </form>
      )}
      <p className="mt-5 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link href="/login" className="preview-link">
          Sign in
        </Link>
      </p>
    </AuthContent>
  );
}
