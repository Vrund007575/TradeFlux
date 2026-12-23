"use client";
import { Building2, MapPin, Contact, FileText } from "lucide-react";
import {
  Controller,
  useForm,
  useWatch,
  type UseFormReturn,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  businessTypes,
  industries,
  countryNames,
  dialCodes,
  defaultDialCode,
  companySchema,
  type Company,
} from "@tradeflux/validation/onboarding";
import { SearchSelect } from "@tradeflux/ui/components/search-select";
import {
  FormField,
  SelectField,
  TextField,
} from "@/components/shared/form-fields";
import { useDemo } from "../hooks/demo-state";
import { useStep } from "../hooks/use-step";
import { Section, StepHeading, StepActions } from "./step-content";

const emptyCompany: Company = {
  legalName: "",
  tradingName: "",
  businessType: "",
  industry: "",
  website: "",
  year: "",
  employees: "",
  country: "",
  state: "",
  city: "",
  postalCode: "",
  address1: "",
  address2: "",
  businessEmail: "",
  callingCode: "",
  phone: "",
  registration: "",
  taxId: "",
  tradeId: "",
};

function CountrySelector({ form }: { form: UseFormReturn<Company> }) {
  return (
    <Controller
      name="country"
      control={form.control}
      render={({ field, fieldState: { error } }) => (
        <FormField name="country" label="Country" error={error?.message}>
          <SearchSelect
            id="country"
            inputRef={field.ref}
            items={countryNames}
            label="Country"
            value={field.value}
            error={error?.message}
            onChange={(country) => {
              field.onChange(country);
              form.setValue("callingCode", defaultDialCode(country), {
                shouldValidate: form.formState.isSubmitted,
              });
            }}
          />
        </FormField>
      )}
    />
  );
}

function PhoneNumberInput({ form }: { form: UseFormReturn<Company> }) {
  const {
    register,
    formState: { errors },
  } = form;
  return (
    <div className="grid min-w-0 grid-cols-[minmax(6rem,0.8fr)_1.5fr] gap-3">
      <SelectField
        label="Calling code"
        aria-label="Country calling code"
        options={dialCodes}
        error={errors.callingCode?.message}
        {...register("callingCode")}
      />
      <TextField
        label="Business phone"
        type="tel"
        inputMode="tel"
        error={errors.phone?.message}
        {...register("phone")}
      />
    </div>
  );
}
export function CompanyForm() {
  const { draft, update } = useDemo();
  const form = useForm<Company>({
    resolver: zodResolver(companySchema),
    defaultValues: draft.company ?? emptyCompany,
  });
  const {
    control,
    register,
    formState: { errors },
  } = form;
  const india = useWatch({ control, name: "country" }) === "India";
  const { submit, reviewing } = useStep(
    form,
    (company) => update({ company }),
    "/onboarding/preferences",
  );
  function field(name: keyof Company, label: string) {
    return { label, error: errors[name]?.message, ...register(name) };
  }
  return (
    <>
      <StepHeading
        title="Tell us about your company"
        description="Use fictional business details for this preview. Optional fields can be left blank."
      />
      <form method="dialog" autoComplete="off" noValidate onSubmit={submit}>
        <div className="grid gap-5">
          <Section title="Company information" id="company" icon={Building2}>
            <TextField {...field("legalName", "Legal company name")} />
            <TextField {...field("tradingName", "Trading name (optional)")} />
            <SelectField
              {...field("businessType", "Business type")}
              options={businessTypes}
            />
            <SelectField
              {...field("industry", "Industry")}
              options={industries}
            />
            <TextField
              {...field("website", "Company website (optional)")}
              type="url"
              placeholder="https://example.test"
            />
            <TextField
              {...field("year", "Year of establishment (optional)")}
              inputMode="numeric"
            />
            <TextField
              {...field("employees", "Number of employees (optional)")}
              inputMode="numeric"
            />
          </Section>
          <Section title="Company location" id="location" icon={MapPin}>
            <CountrySelector form={form} />
            <TextField {...field("state", "State or province")} />
            <TextField {...field("city", "City")} />
            <TextField {...field("postalCode", "Postal code")} />
            <TextField {...field("address1", "Address line 1")} />
            <TextField {...field("address2", "Address line 2 (optional)")} />
          </Section>
          <Section title="Business contact" id="contact" icon={Contact}>
            <TextField
              {...field("businessEmail", "Business email")}
              type="email"
            />
            <PhoneNumberInput form={form} />
          </Section>
          <Section
            title="Registration information"
            id="registration"
            icon={FileText}
          >
            <p className="text-sm text-muted-foreground sm:col-span-2">
              Use invented identifiers only. Registration numbers are not
              verified.
            </p>
            <TextField
              {...field(
                "registration",
                "Business registration number (optional)",
              )}
            />
            <TextField
              {...field(
                "taxId",
                india
                  ? "GSTIN (optional)"
                  : "Tax identification number (optional)",
              )}
            />
            <TextField
              {...field(
                "tradeId",
                india
                  ? "Importer Exporter Code (IEC) (optional)"
                  : "Import-export registration number (optional)",
              )}
            />
          </Section>
        </div>
        <StepActions
          back={reviewing ? "/onboarding/review" : "/onboarding/role"}
          label={reviewing ? "Save and review" : "Continue"}
        />
      </form>
    </>
  );
}
