import { z } from "zod";

export const email = z
  .string()
  .trim()
  .min(1, "Enter your email address.")
  .pipe(z.email("Enter a valid email address."));
const name = z.string().trim().min(1, "Enter a name.");
export const profileSchema = z.object({
  firstName: name,
  lastName: name,
  email,
});
export const recoverySchema = z.object({ email });
export const loginSchema = recoverySchema.extend({
  password: z.string().min(1, "Enter your password."),
  remember: z.boolean(),
});
export const minimumLength = 15;
const passwords = {
  password: z
    .string()
    .refine(
      (value) => Array.from(value).length >= minimumLength,
      "Use at least 15 characters.",
    ),
  confirm: z.string().min(1, "Confirm your password."),
};
const match = ({ password, confirm }: { password: string; confirm: string }) =>
  password === confirm;
const mismatch = { path: ["confirm"], message: "Passwords do not match." };
export const resetSchema = z.object(passwords).refine(match, mismatch);
export const signupSchema = profileSchema
  .extend({
    ...passwords,
    terms: z
      .boolean()
      .refine((accepted) => accepted, "Accept the demo terms to continue."),
  })
  .refine(match, mismatch);
export const codeSchema = z.object({
  code: z.string().regex(/^\d{6}$/, "Enter the six-digit code."),
});
export type Profile = z.infer<typeof profileSchema>;
export type Signup = z.infer<typeof signupSchema>;
export type Login = z.infer<typeof loginSchema>;
