"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Pencil } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { profileSchema } from "@tradeflux/validation/auth";
import {
  roleSchema,
  companySchema,
  preferencesSchema,
} from "@tradeflux/validation/onboarding";
import { TextField } from "@/components/shared/form-fields";
import { Button } from "@tradeflux/ui/components/button";
import { previewService } from "@/features/auth/services/preview";
import { useDemo } from "../hooks/demo-state";
import { StepHeading, StepActions } from "./step-content";
import { Restart } from "./stepper";

function ReviewSection({
  title,
  href,
  rows,
  onEdit,
}: {
  title: string;
  href?: string;
  rows: Record<string, string>;
  onEdit?: () => void;
}) {
  const { update } = useDemo();
  const edit = (
    <>
      <Pencil size={15} aria-hidden /> Edit
    </>
  );
  const style = "preview-link inline-flex min-h-11 items-center gap-2 text-sm";
  return (
    <section className="min-w-0 rounded-xl border bg-card px-5 pt-3 pb-5 shadow-xs sm:px-6">
      <div className="mb-3 flex items-center justify-between gap-2 border-b pb-2">
        <h2 className="font-semibold text-navy">{title}</h2>
        {href ? (
          <Link
            className={style}
            aria-label={"Edit " + title}
            href={href}
            onClick={() => update({ editing: true })}
          >
            {edit}
          </Link>
        ) : (
          <button
            className={style}
            aria-label={"Edit " + title}
            onClick={onEdit}
          >
            {edit}
          </button>
        )}
      </div>
      <dl className="grid gap-3 text-sm">
        {Object.entries(rows).map(([label, value]) => (
          <div
            key={label}
            className="flex flex-wrap justify-between gap-x-4 gap-y-1"
          >
            <dt className="text-muted-foreground">{label}</dt>
            <dd className="min-w-0 font-medium wrap-anywhere">
              {value || "—"}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function EditProfile({ done }: { done: () => void }) {
  const { draft, update } = useDemo();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: draft.profile,
  });
  return (
    <form
      noValidate
      method="dialog"
      onSubmit={handleSubmit((profile) => {
        update({ profile });
        done();
      })}
      className="grid gap-4 rounded-xl border bg-card p-5"
    >
      <h2 className="font-semibold">Edit user information</h2>
      <TextField
        label="First name"
        error={errors.firstName?.message}
        {...register("firstName")}
      />
      <TextField
        label="Last name"
        error={errors.lastName?.message}
        {...register("lastName")}
      />
      <TextField
        type="email"
        label="Work email address"
        error={errors.email?.message}
        {...register("email")}
      />
      <div className="flex gap-3">
        <Button type="submit" className="h-11">
          Save changes
        </Button>
        <Button type="button" className="h-11" variant="outline" onClick={done}>
          Cancel
        </Button>
      </div>
    </form>
  );
}

export function Review() {
  const { draft, update } = useDemo();
  const [editing, setEditing] = useState(false);
  const [busy, setBusy] = useState(false);
  const router = useRouter();
  const profile = draft.profile;
  const roles = roleSchema.safeParse({ roles: draft.roles }).data?.roles;
  const company = companySchema.safeParse(draft.company).data;
  const preferences = preferencesSchema.safeParse(draft.preferences).data;
  const heading = (
    <StepHeading
      title="Review your information"
      description="Check the details below. Completing this demo will not create an account or register a business."
    />
  );
  if (!roles || !company || !preferences) {
    const href = !roles ? "role" : !company ? "company" : "preferences";
    return (
      <>
        {heading}
        <div className="rounded-xl border bg-card p-6">
          <h2 className="text-lg font-semibold">Your setup is incomplete</h2>
          <p className="my-3 text-muted-foreground">
            Demo details only last until you refresh or leave the preview. Fill
            in the missing steps or restart with fictional data.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              href={"/onboarding/" + href}
              className="preview-link"
              onClick={() => update({ editing: false })}
            >
              Continue setup
            </Link>
            <Restart />
          </div>
        </div>
      </>
    );
  }
  const india = company.country === "India";
  return (
    <>
      {heading}
      <div className="grid gap-4 md:grid-cols-2">
        {editing ? (
          <EditProfile done={() => setEditing(false)} />
        ) : (
          <ReviewSection
            title="User information"
            onEdit={() => setEditing(true)}
            rows={{
              "First name": profile?.firstName ?? "",
              "Last name": profile?.lastName ?? "",
              "Work email": profile?.email ?? "",
            }}
          />
        )}
        <ReviewSection
          title="Business roles"
          href="/onboarding/role"
          rows={{ Activities: roles.join(", ") }}
        />
        <ReviewSection
          title="Company information"
          href="/onboarding/company#company"
          rows={{
            "Legal name": company.legalName,
            "Trading name": company.tradingName,
            "Business type": company.businessType,
            Industry: company.industry,
            Website: company.website,
            Established: company.year,
            Employees: company.employees,
          }}
        />
        <ReviewSection
          title="Business location"
          href="/onboarding/company#location"
          rows={{
            Country: company.country,
            "State or province": company.state,
            City: company.city,
            "Postal code": company.postalCode,
            "Address line 1": company.address1,
            "Address line 2": company.address2,
          }}
        />
        <ReviewSection
          title="Contact information"
          href="/onboarding/company#contact"
          rows={{
            "Business email": company.businessEmail,
            Phone: company.callingCode + " " + company.phone,
          }}
        />
        <ReviewSection
          title="Registration information"
          href="/onboarding/company#registration"
          rows={{
            Registration: company.registration,
            [india ? "GSTIN" : "Tax ID"]: company.taxId,
            [india ? "IEC" : "Import-export ID"]: company.tradeId,
          }}
        />
        <ReviewSection
          title="Trade preferences"
          href="/onboarding/preferences#trade"
          rows={{
            Activity: preferences.activity,
            Imports: preferences.imports.join(", "),
            Exports: preferences.exports.join(", "),
            Currency: preferences.currency,
            Language: preferences.language,
            "Time zone": preferences.timeZone,
            "Monthly shipments": preferences.shipments,
            Units: preferences.measurement,
          }}
        />
        <ReviewSection
          title="Notification preferences"
          href="/onboarding/preferences#notifications"
          rows={{ Selected: preferences.notifications.join(", ") || "None" }}
        />
      </div>
      {!profile && (
        <p role="status" className="mt-4 text-sm text-warning">
          Edit user information to add a fictional name and email before
          completing setup.
        </p>
      )}
      <form
        method="dialog"
        onSubmit={async (event) => {
          event.preventDefault();
          if (!profile || editing || busy) {
            setEditing(true);
            window.scrollTo(0, 0);
            return;
          }
          setBusy(true);
          await previewService.createOrganization({
            profile,
            roles,
            company,
            preferences,
          });
          update({ completed: true, editing: false });
          router.push("/onboarding/complete");
        }}
      >
        <StepActions
          back="/onboarding/preferences"
          label="Complete setup"
          busy={busy}
        />
      </form>
    </>
  );
}
