export const OFFICIAL_SLOGAN = "من بيتك لمشروعك وشركتك، AMAN X معك";

export const SERVICE_KEYS = [
  "home",
  "projects",
  "companies",
  "technical_support",
  "store",
] as const;

export type ServiceKey = (typeof SERVICE_KEYS)[number];

export const REQUEST_SERVICE_KEYS = [
  "home",
  "projects",
  "companies",
  "technical_support",
] as const;

export type ServiceType = (typeof REQUEST_SERVICE_KEYS)[number];

export const ISSUE_KEYS = [
  "internet_network",
  "connection",
  "device_setup",
  "other",
] as const;

export type IssueType = (typeof ISSUE_KEYS)[number];

export const OWNER_FIELD_KEYS = [
  "phone",
  "email",
  "coverage",
  "hours",
  "registry",
  "social",
] as const;

export type OwnerFieldKey = (typeof OWNER_FIELD_KEYS)[number];

export const CATEGORY_KEYS = ["network", "devices", "accessories"] as const;

export type ProductCategory = (typeof CATEGORY_KEYS)[number];

export const POINT_KEYS = ["visit", "range", "store"] as const;

export const STEP_KEYS = ["send", "match", "visit", "follow"] as const;

export function parseService(value: string | undefined): ServiceType {
  if (
    value &&
    (REQUEST_SERVICE_KEYS as readonly string[]).includes(value)
  ) {
    return value as ServiceType;
  }
  return "technical_support";
}

export function serviceHref(key: ServiceKey): string {
  if (key === "store") return "/store";
  return `/support?service=${key}`;
}
