import type { AuthService, AuthResult } from "../types/service";

export const demoCode = "123456";
export const exampleEmail = "demo@example.test";

// This adapter only demonstrates UI states. It never creates a session or sends data.
async function preview(): Promise<AuthResult> {
  await new Promise((resolve) => setTimeout(resolve, 420));
  return { outcome: "preview" };
}
export const previewService: AuthService = {
  signIn: preview,
  signUp: preview,
  requestPasswordReset: preview,
  resetPassword: preview,
  resendVerificationCode: preview,
  createOrganization: preview,
  async verifyEmail({ code }) {
    await preview();
    return {
      outcome:
        code === demoCode
          ? "preview"
          : code === "000000"
            ? "expired"
            : "invalid",
    };
  },
};
