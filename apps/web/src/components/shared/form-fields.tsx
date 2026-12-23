import type { ComponentProps, ReactNode } from "react";
import { ArrowRight, LoaderCircle } from "lucide-react";
import { Label } from "@tradeflux/ui/components/label";
import { Input } from "@tradeflux/ui/components/input";
import { Button } from "@tradeflux/ui/components/button";
import { cn } from "@tradeflux/ui/lib/utils";

export function FormError({ id, message }: { id: string; message?: string }) {
  return message ? (
    <p
      id={id + "-error"}
      role="alert"
      className="mt-1.5 text-sm text-destructive"
    >
      {message}
    </p>
  ) : null;
}
export function validity(id: string, error?: string) {
  return {
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? id + "-error" : undefined,
  };
}
type FieldProps = { name: string; label: string; error?: string };
export function FormField({
  name,
  label,
  error,
  children,
}: { children: ReactNode } & FieldProps) {
  return (
    <div className="min-w-0">
      <Label htmlFor={name} className="mb-2 leading-5">
        {label}
      </Label>
      {children}
      <FormError id={name} message={error} />
    </div>
  );
}
export function TextField({
  label,
  error,
  name,
  className,
  ...props
}: FieldProps & ComponentProps<"input">) {
  return (
    <FormField name={name} label={label} error={error}>
      <Input
        id={name}
        name={name}
        className={cn("form-control", className)}
        {...validity(name, error)}
        {...props}
      />
    </FormField>
  );
}
export function SelectField({
  label,
  error,
  name,
  options,
  ...props
}: FieldProps & ComponentProps<"select"> & { options: readonly string[] }) {
  return (
    <FormField name={name} label={label} error={error}>
      <select
        id={name}
        name={name}
        className="form-control"
        {...validity(name, error)}
        {...props}
      >
        <option value="">
          {name === "callingCode" ? "Code" : "Select an option"}
        </option>
        {options.map((value) => (
          <option key={value} value={value}>
            {value}
          </option>
        ))}
      </select>
    </FormField>
  );
}
export function CheckField({
  name,
  label,
  error,
  ...props
}: Omit<FieldProps, "label"> & { label: ReactNode } & ComponentProps<"input">) {
  return (
    <div>
      <label className="flex min-h-11 cursor-pointer items-center gap-2.5 text-sm">
        <input
          type="checkbox"
          className="size-4 shrink-0 accent-primary"
          name={name}
          {...validity(name, error)}
          {...props}
        />
        {label}
      </label>
      <FormError id={name} message={error} />
    </div>
  );
}
export function LoadingSpinner() {
  return <LoaderCircle aria-hidden className="size-5 animate-spin" />;
}
export function SubmitButton({
  busy,
  children,
  className,
}: {
  busy: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Button
      type="submit"
      disabled={busy}
      aria-busy={busy}
      className={cn(
        "h-12 w-full gap-2 rounded-lg px-5 text-[15px] font-semibold",
        className,
      )}
    >
      {busy ? (
        <>
          <LoadingSpinner />
          Checking…
        </>
      ) : (
        <>
          {children}
          <ArrowRight aria-hidden className="size-4.5" />
        </>
      )}
    </Button>
  );
}
