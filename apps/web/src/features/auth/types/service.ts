import type { Login, Profile } from "@tradeflux/validation/auth";
import type {
  Company,
  Preferences,
  Role,
} from "@tradeflux/validation/onboarding";

export interface OrganizationRequest {
  profile: Profile;
  roles: Role[];
  company: Company;
  preferences: Preferences;
}
export interface AuthResult {
  outcome: "preview" | "success" | "invalid" | "expired";
}
export interface AuthService {
  signIn(request: Login): Promise<AuthResult>;
  signUp(
    request: Profile & { password: string; terms: boolean },
  ): Promise<AuthResult>;
  requestPasswordReset(request: { email: string }): Promise<AuthResult>;
  resetPassword(request: {
    password: string;
    token?: string;
  }): Promise<AuthResult>;
  verifyEmail(request: { email: string; code: string }): Promise<AuthResult>;
  resendVerificationCode(request: { email: string }): Promise<AuthResult>;
  createOrganization(request: OrganizationRequest): Promise<AuthResult>;
}
