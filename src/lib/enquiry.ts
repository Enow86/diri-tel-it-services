import type { Dictionary } from "@/content/ui";

export type FieldError = keyof Dictionary["form"]["errors"];
export type Status = "idle" | "success" | "invalid" | "spam" | "limited" | "failed";
export type FormState = { status: Status; errors: Record<string, FieldError>; values: Record<string, string> };

export const initialState: FormState = { status: "idle", errors: {}, values: {} };

export const limits: Record<string, number> = {
  name: 100, company: 150, email: 200, phone: 40, service: 120, location: 120, timeline: 120, message: 4000,
};
