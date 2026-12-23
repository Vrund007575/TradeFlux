"use client";
import { Globe2, Bell } from "lucide-react";
import { Controller, useForm, type Control } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  preferencesSchema,
  activities,
  countryNames,
  currencies,
  languages,
  volumes,
  measurements,
  alerts,
  type Preferences,
} from "@tradeflux/validation/onboarding";
import { SearchSelect } from "@tradeflux/ui/components/search-select";
import {
  FormField,
  CheckField,
  SelectField,
} from "@/components/shared/form-fields";
import { useDemo } from "../hooks/demo-state";
import { useStep } from "../hooks/use-step";
import { Section, StepHeading, StepActions } from "./step-content";

const defaults: Preferences = {
  activity: "",
  imports: [],
  exports: [],
  currency: "",
  language: "English",
  timeZone: "UTC",
  shipments: "",
  measurement: "Metric",
  notifications: [],
};

function CountryMultiSelect({
  name,
  label,
  control,
}: {
  name: "imports" | "exports";
  label: string;
  control: Control<Preferences>;
}) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState: { error } }) => (
        <FormField label={label} name={name} error={error?.message}>
          <SearchSelect
            multiple
            id={name}
            label={label}
            inputRef={field.ref}
            value={field.value}
            onChange={field.onChange}
            items={countryNames}
            error={error?.message}
          />
        </FormField>
      )}
    />
  );
}

export function PreferencesForm({ zones }: { zones: string[] }) {
  const { draft, update } = useDemo();
  const form = useForm<Preferences>({
    resolver: zodResolver(preferencesSchema),
    defaultValues: draft.preferences ?? defaults,
  });
  const {
    control,
    register,
    formState: { errors },
  } = form;
  const { submit, reviewing } = useStep(
    form,
    (preferences) => update({ preferences }),
    "/onboarding/review",
  );
  return (
    <>
      <StepHeading
        title="Set your trade preferences"
        description="Choose your markets, units and regional settings. Language is a preference only."
      />
      <form noValidate method="dialog" onSubmit={submit}>
        <div className="grid gap-5">
          <Section title="Trade preferences" id="trade" icon={Globe2}>
            <SelectField
              label="Primary business activity"
              options={activities}
              error={errors.activity?.message}
              {...register("activity")}
            />
            <SelectField
              label="Preferred currency"
              options={currencies}
              error={errors.currency?.message}
              {...register("currency")}
            />
            <CountryMultiSelect
              name="imports"
              label="Import countries (optional)"
              control={control}
            />
            <CountryMultiSelect
              name="exports"
              label="Export countries (optional)"
              control={control}
            />
            <SelectField
              label="Preferred language"
              options={languages}
              error={errors.language?.message}
              {...register("language")}
            />
            <SelectField
              label="Time zone"
              options={zones}
              error={errors.timeZone?.message}
              {...register("timeZone")}
            />
            <SelectField
              label="Estimated monthly shipments"
              options={volumes}
              error={errors.shipments?.message}
              {...register("shipments")}
            />
            <SelectField
              label="Preferred measurement system"
              options={measurements}
              error={errors.measurement?.message}
              {...register("measurement")}
            />
          </Section>
          <Section
            title="Notification preferences"
            id="notifications"
            icon={Bell}
          >
            <p className="text-sm text-muted-foreground sm:col-span-2">
              Optional selections for the preview. No notifications will be
              sent.
            </p>
            <div className="grid sm:col-span-2 sm:grid-cols-2">
              {alerts.map((label) => (
                <CheckField
                  label={label}
                  key={label}
                  value={label}
                  {...register("notifications")}
                />
              ))}
            </div>
          </Section>
        </div>
        <StepActions
          back={reviewing ? "/onboarding/review" : "/onboarding/company"}
          label={reviewing ? "Save and review" : "Review information"}
        />
      </form>
    </>
  );
}
