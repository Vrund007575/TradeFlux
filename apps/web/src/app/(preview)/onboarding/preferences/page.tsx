import { PreferencesForm } from "@/features/onboarding/components/preferences";
export const metadata = { title: "Preferences" };
export default function Page() {
  return (
    <PreferencesForm
      zones={[
        "UTC",
        ...new Set(
          [...Intl.supportedValuesOf("timeZone"), "Asia/Kolkata"].sort(),
        ),
      ]}
    />
  );
}
