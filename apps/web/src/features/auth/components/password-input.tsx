"use client";
import { useState, type ComponentProps } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Input } from "@tradeflux/ui/components/input";
import { FormField, validity } from "@/components/shared/form-fields";

export function PasswordInput({
  name,
  label,
  error,
  ...props
}: ComponentProps<"input"> & { name: string; label: string; error?: string }) {
  const [visible, setVisible] = useState(false);
  const Icon = visible ? EyeOff : Eye;
  return (
    <FormField name={name} label={label} error={error}>
      <div className="relative">
        <Input
          className="form-control pr-12!"
          id={name}
          name={name}
          autoComplete="new-password"
          type={visible ? "text" : "password"}
          {...validity(name, error)}
          {...props}
        />
        <button
          type="button"
          aria-label={(visible ? "Hide " : "Show ") + label.toLowerCase()}
          aria-controls={name}
          className="absolute inset-y-0 right-0 grid w-12 place-items-center rounded-lg text-muted-foreground hover:text-link"
          onClick={() => setVisible((v) => !v)}
        >
          <Icon aria-hidden size={19} />
        </button>
      </div>
    </FormField>
  );
}
