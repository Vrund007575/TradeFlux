import test from "node:test";
import assert from "node:assert/strict";
import {
  signupSchema,
  resetSchema,
  loginSchema,
  codeSchema,
} from "../src/auth.ts";
import {
  companySchema,
  roleSchema,
  preferencesSchema,
} from "../src/onboarding.ts";

const password = "a long demo phrase";
const signup = {
  firstName: "Álex",
  lastName: "李",
  email: "demo@example.test",
  password,
  confirm: password,
  terms: true,
};
test("signup accepts international names, spaces and long passphrases", () => {
  for (const value of [
    password,
    "a".repeat(15),
    "🐳".repeat(15),
    "demo ".repeat(100),
  ]) {
    assert.ok(
      signupSchema.safeParse({ ...signup, password: value, confirm: value })
        .success,
    );
  }
});
test("signup requires consent, matching passwords and a 15 character minimum", () => {
  for (const patch of [
    { firstName: " " },
    { terms: false },
    { email: "bad" },
    { confirm: "other" },
    { password: "🐳".repeat(14), confirm: "🐳".repeat(14) },
  ])
    assert.equal(
      signupSchema.safeParse({ ...signup, ...patch }).success,
      false,
    );
  assert.equal(
    resetSchema.safeParse({ password, confirm: "different" }).success,
    false,
  );
});
test("login requires a password, without enforcing the new password policy", () => {
  assert.equal(
    loginSchema.safeParse({
      email: signup.email,
      password: "",
      remember: false,
    }).success,
    false,
  );
  assert.ok(
    loginSchema.safeParse({
      email: signup.email,
      password: "demo",
      remember: false,
    }).success,
  );
});
test("codes are exactly six numeric characters, including leading zeroes", () => {
  for (const code of ["", "12345", "1234567", "12x456"])
    assert.equal(codeSchema.safeParse({ code }).success, false);
  assert.ok(codeSchema.safeParse({ code: "012345" }).success);
});
test("business activities require at least one recognized option", () => {
  for (const roles of [[], ["Admin"]])
    assert.equal(roleSchema.safeParse({ roles }).success, false);
  assert.ok(roleSchema.safeParse({ roles: ["Importer", "Buyer"] }).success);
});
const company = {
  legalName: "Demo 株式会社",
  tradingName: "",
  businessType: "Other",
  industry: "Other",
  website: "",
  year: "",
  employees: "",
  country: "Japan",
  state: "東京都",
  city: "新宿区",
  address1: "テスト 1",
  address2: "",
  postalCode: "000-0000",
  callingCode: "+81",
  phone: "00000000",
  businessEmail: signup.email,
  registration: "",
  taxId: "TEST-CODE",
  tradeId: "",
};
test("company accepts Unicode addresses and optional international registration fields", () => {
  assert.ok(companySchema.safeParse(company).success);
  for (const change of [
    { year: "3000" },
    { phone: "abc" },
    { website: "javascript:bad" },
    { employees: "1.5" },
    { country: "Nowhere" },
    { city: " " },
    { callingCode: "+000" },
  ])
    assert.equal(
      companySchema.safeParse({ ...company, ...change }).success,
      false,
    );
});
test("preferences require supported choices and real time zones", () => {
  const form = {
    activity: "Both",
    imports: ["India"],
    exports: [],
    currency: "INR",
    language: "English",
    timeZone: "Asia/Kolkata",
    shipments: "11–50",
    measurement: "Metric",
    notifications: [],
  };
  assert.ok(preferencesSchema.safeParse(form).success);
  for (const patch of [
    { currency: "BAD" },
    { timeZone: "No/Zone" },
    { imports: ["Unknown"] },
  ])
    assert.equal(
      preferencesSchema.safeParse({ ...form, ...patch }).success,
      false,
    );
});
