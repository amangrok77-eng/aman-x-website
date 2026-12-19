type SubmitErrorCopy = {
  migration: string;
  genericError: string;
  errors: {
    name: string;
    phone: string;
    email: string;
    service: string;
    issue: string;
    description: string;
    area: string;
    location: string;
    preferredTime: string;
    subject: string;
    message: string;
    contactChannel: string;
  };
};

export function messageForSubmitError(errorMessage: string, copy: SubmitErrorCopy): string {
  const message = errorMessage.toLowerCase();
  if (message.includes("invalid phone")) return copy.errors.phone;
  if (message.includes("invalid email")) return copy.errors.email;
  if (message.includes("invalid issue")) return copy.errors.issue;
  if (message.includes("invalid description")) return copy.errors.description;
  if (message.includes("invalid area")) return copy.errors.area;
  if (message.includes("invalid location")) return copy.errors.location;
  if (message.includes("invalid preferred")) return copy.errors.preferredTime;
  if (message.includes("invalid subject")) return copy.errors.subject;
  if (message.includes("invalid message")) return copy.errors.message;
  if (message.includes("invalid contact")) return copy.errors.contactChannel;
  if (message.includes("invalid customer") || message.includes("invalid name")) return copy.errors.name;
  if (message.includes("invalid service")) return copy.errors.service;
  if (message.includes("could not find the function") || message.includes("schema cache")) {
    return copy.migration;
  }
  return copy.genericError;
}

export function readSubmitPayload(data: unknown): { referenceCode: string; status: "assigned" | "new" } | null {
  const value = typeof data === "string" ? safeJson(data) : data;
  if (!value || typeof value !== "object") return null;
  const record = value as Record<string, unknown>;
  if (record.ok !== true || typeof record.reference_code !== "string") return null;
  return {
    referenceCode: record.reference_code,
    status: record.status === "assigned" ? "assigned" : "new",
  };
}

function safeJson(value: string): unknown {
  try {
    return JSON.parse(value);
  } catch {
    return null;
  }
}
