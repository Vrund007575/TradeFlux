"use client";
import {
  ArrowDownToLine,
  ArrowUpFromLine,
  Factory,
  ShoppingCart,
  Truck,
  Stamp,
  Wallet,
  Check,
  type LucideIcon,
} from "lucide-react";
import { useForm, type UseFormRegisterReturn } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { roles, roleSchema, type Role } from "@tradeflux/validation/onboarding";
import { FormError } from "@/components/shared/form-fields";
import { useDemo } from "../hooks/demo-state";
import { useStep } from "../hooks/use-step";
import { StepActions, StepHeading } from "./step-content";

const descriptions: Record<Role, [LucideIcon, string]> = {
  Importer: [ArrowDownToLine, "Bring goods into your country."],
  Exporter: [ArrowUpFromLine, "Ship products to overseas markets."],
  Supplier: [Factory, "Supply goods to trading partners."],
  Buyer: [ShoppingCart, "Source products and place orders."],
  "Freight Forwarder": [Truck, "Coordinate freight and transport."],
  "Customs Broker": [Stamp, "Manage customs documentation."],
  "Finance Manager": [Wallet, "Track invoices and payments."],
};
function RoleSelectionCard({
  role,
  input,
}: {
  role: Role;
  input: UseFormRegisterReturn;
}) {
  const [Icon, description] = descriptions[role];
  return (
    <label className="group relative flex cursor-pointer flex-col items-start gap-2 rounded-xl border bg-card p-5 pr-8 shadow-xs transition-colors hover:border-link/60 has-checked:border-link has-checked:bg-secondary has-focus-visible:ring-2 has-focus-visible:ring-link has-focus-visible:ring-offset-2">
      <input
        type="checkbox"
        {...input}
        value={role}
        className="peer sr-only"
        aria-label={role}
      />
      <span className="absolute top-5 right-4 grid size-5 place-items-center rounded-md border border-input text-transparent peer-checked:border-primary peer-checked:bg-primary peer-checked:text-white">
        <Check size={15} aria-hidden />
      </span>
      <span className="mb-2 grid size-10 place-items-center rounded-lg bg-secondary text-link group-has-checked:bg-card">
        <Icon size={21} aria-hidden />
      </span>
      <strong className="font-semibold text-navy">{role}</strong>
      <span className="text-sm text-muted-foreground">{description}</span>
    </label>
  );
}
export function RoleForm() {
  const { draft, update } = useDemo();
  const form = useForm<{ roles: Role[] }>({
    resolver: zodResolver(roleSchema),
    defaultValues: { roles: draft.roles ?? [] },
  });
  const { reviewing, submit } = useStep(form, update, "/onboarding/company");
  return (
    <>
      <StepHeading
        title="How will you use TradeFlux?"
        description="Select all that apply. These activities describe your work and grant no permissions."
      />
      <form method="dialog" noValidate onSubmit={submit}>
        <fieldset
          aria-describedby={
            form.formState.errors.roles ? "roles-error" : undefined
          }
        >
          <legend className="sr-only">Business roles</legend>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {roles.map((role) => (
              <RoleSelectionCard
                key={role}
                role={role}
                input={form.register("roles")}
              />
            ))}
          </div>
          <FormError
            id="roles"
            message={form.formState.errors.roles?.message}
          />
        </fieldset>
        <StepActions
          back={reviewing ? "/onboarding/review" : "/verify-email"}
          label={reviewing ? "Save and review" : "Continue"}
        />
      </form>
    </>
  );
}
