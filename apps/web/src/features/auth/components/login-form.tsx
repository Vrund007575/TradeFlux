"use client";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type Login } from "@tradeflux/validation/auth";
import { AuthContent, Success } from "./auth-content";
import { PasswordInput } from "./password-input";
import {
  TextField,
  CheckField,
  SubmitButton,
} from "@/components/shared/form-fields";
import { previewService } from "../services/preview";

export function LoginForm() {
  const {
    register,
    resetField,
    handleSubmit,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<Login>({
    resolver: zodResolver(loginSchema),
    defaultValues: { remember: false },
  });
  return (
    <AuthContent
      title="Welcome back"
      description="Sign in to your TradeFlux workspace."
    >
      <form
        method="dialog"
        noValidate
        className="grid gap-5"
        onSubmit={handleSubmit(async (data) => {
          await previewService.signIn(data);
          resetField("password", { defaultValue: "" });
        })}
      >
        <TextField
          label="Email address"
          type="email"
          placeholder="you@example.test"
          autoComplete="username"
          error={errors.email?.message}
          {...register("email")}
        />
        <PasswordInput
          label="Password"
          autoComplete="current-password"
          placeholder="Enter your password"
          error={errors.password?.message}
          {...register("password")}
        />
        <div className="-my-2 flex flex-wrap items-center justify-between gap-x-2 text-sm">
          <CheckField label="Remember me" {...register("remember")} />
          <Link href="/forgot-password" className="preview-link py-3">
            Forgot password?
          </Link>
        </div>
        <SubmitButton busy={isSubmitting}>Sign in</SubmitButton>
        {isSubmitSuccessful && (
          <Success>
            Demo form checked. Sign-in integration is pending. No session or
            remembered login was created.
          </Success>
        )}
      </form>
      <p className="mt-6 text-center text-sm text-muted-foreground">
        New to TradeFlux?{" "}
        <Link href="/signup" className="preview-link">
          Create account
        </Link>
      </p>
    </AuthContent>
  );
}
