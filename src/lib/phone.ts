const DIGIT_MAP: Record<string, string> = {
  "٠": "0",
  "١": "1",
  "٢": "2",
  "٣": "3",
  "٤": "4",
  "٥": "5",
  "٦": "6",
  "٧": "7",
  "٨": "8",
  "٩": "9",
  "۰": "0",
  "۱": "1",
  "۲": "2",
  "۳": "3",
  "۴": "4",
  "۵": "5",
  "۶": "6",
  "۷": "7",
  "۸": "8",
  "۹": "9",
};

const PHONE_PATTERN = /^\+?[0-9]{8,15}$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function normalizePhone(input: string): string {
  let out = "";
  for (const ch of input.trim()) {
    const mapped = DIGIT_MAP[ch];
    if (mapped) {
      out += mapped;
      continue;
    }
    if (ch >= "0" && ch <= "9") {
      out += ch;
      continue;
    }
    if (ch === "+") {
      out += ch;
      continue;
    }
    if (
      ch === " " ||
      ch === "-" ||
      ch === "(" ||
      ch === ")" ||
      ch === "\u00a0" ||
      ch === "\u200e" ||
      ch === "\u200f" ||
      ch === "ـ"
    ) {
      continue;
    }
    out += ch;
  }
  return out;
}

export function isValidPhone(input: string): boolean {
  return PHONE_PATTERN.test(normalizePhone(input));
}

export function isValidEmail(input: string): boolean {
  const value = input.trim();
  return value.length > 0 && value.length <= 160 && EMAIL_PATTERN.test(value);
}
