import { minimumLength } from "@tradeflux/validation/auth";

const levels = [
  ["Weak", "Try a longer phrase with unrelated words.", "bg-destructive"],
  ["Fair", "Try adding another unrelated word.", "bg-warning"],
  ["Good", "More unique words can improve this estimate.", "bg-blue-500"],
  ["Strong", "Use a unique passphrase for each account.", "bg-success"],
] as const;
export function PasswordStrengthIndicator({ password }: { password: string }) {
  const chars = Array.from(password);
  const distinct = new Set(chars).size;
  const score =
    chars.length < minimumLength || distinct < 5
      ? 0
      : chars.length < 18 || distinct < 8
        ? 1
        : chars.length < 24 || distinct < 11
          ? 2
          : 3;
  const [label, hint, color] = levels[score];
  return (
    <div
      id="strength"
      className="mt-2 space-y-2 text-[13px] leading-5 text-muted-foreground"
    >
      <div aria-hidden className="flex gap-1">
        {levels.map(([name], index) => (
          <span
            key={name}
            className={
              "h-1 flex-1 rounded-full " +
              (password && index <= score ? color : "bg-border")
            }
          />
        ))}
      </div>
      <p>Use at least {minimumLength} characters. Spaces are welcome.</p>
      <p aria-live="polite" className="min-h-5">
        {password ? (
          <>
            <strong>{label}</strong> estimate. {hint}
          </>
        ) : (
          "Strength is estimated locally and is no guarantee."
        )}
      </p>
    </div>
  );
}
