const EMOJI_RE = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
const PERSON_RE = /^[A-Za-zÀ-ÖØ-öø-ÿ0-9\s'.\-&()]+$/;
const SUBDOMAIN_RE = /^[a-z0-9](?:[a-z0-9-]{1,38}[a-z0-9])$/;
const DOMAIN_RE = /^([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,}$/;
const HEX_RE = /^#[0-9a-fA-F]{6}$/;
const PIN4_RE = /^\d{4}$/;
const OTP6_RE = /^\d{6}$/;

export function todayIsoLocal() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function validateRequiredText(val, label = "Field", min = 2, max = 100) {
  const s = String(val || "").trim();
  if (!s) return `${label} is required.`;
  if (s.length < min) return `${label} must be at least ${min} characters.`;
  if (s.length > max) return `${label} cannot exceed ${max} characters.`;
  if (/[\x00-\x08\x0B\x0C\x0E-\x1F]/.test(s)) return `${label} contains invalid characters.`;
  return null;
}

export function validatePersonName(val, label = "Name") {
  const s = String(val || "").trim();
  if (!s) return `${label} is required.`;
  if (s.length < 2 || s.length > 60) return `${label} must be between 2 and 60 characters.`;
  if (EMOJI_RE.test(s) || !PERSON_RE.test(s)) {
    return `${label} contains unsupported symbols or emojis.`;
  }
  return null;
}

export function validateEmail(val, { required = true, label = "Email" } = {}) {
  const s = String(val || "").trim();
  if (!s) return required ? `${label} is required.` : null;
  if (EMOJI_RE.test(s) || !EMAIL_RE.test(s)) {
    return `Please enter a valid email address.`;
  }
  return null;
}

export function validatePhone(val, { required = true, label = "Phone number" } = {}) {
  const s = String(val || "").trim();
  if (!s) return required ? `${label} is required.` : null;
  const digits = s.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) {
    return `${label} must contain 10 to 15 digits.`;
  }
  if (!/^\+?[0-9\s\-().]{10,22}$/.test(s)) {
    return `${label} contains invalid characters.`;
  }
  return null;
}

export function validateStrongPassword(val, label = "Password") {
  const s = String(val || "");
  if (!s) return `${label} is required.`;
  if (s.length < 8) return `${label} must be at least 8 characters long.`;
  if (!/[A-Z]/.test(s)) return `${label} must contain at least one uppercase letter.`;
  if (!/[a-z]/.test(s)) return `${label} must contain at least one lowercase letter.`;
  if (!/\d/.test(s)) return `${label} must contain at least one number.`;
  if (!/[^A-Za-z0-9]/.test(s)) return `${label} must contain at least one special character (e.g. @#$!).`;
  return null;
}

export function validateSubdomain(val) {
  const s = String(val || "").trim().toLowerCase();
  if (!s) return "Subdomain is required.";
  if (s.length < 3 || s.length > 40) return "Subdomain must be 3 to 40 characters.";
  if (!SUBDOMAIN_RE.test(s)) {
    return "Subdomain must start and end with a letter/number and use only lowercase letters, numbers, or hyphens.";
  }
  return null;
}

export function validateCustomDomain(val) {
  const raw = String(val || "").trim().toLowerCase();
  if (!raw) return null;
  if (/^https?:\/\//i.test(raw) || raw.includes("/")) {
    return "Enter only the hostname (e.g. orders.myrestaurant.com) without http:// or paths.";
  }
  if (raw === "localhost" || raw.endsWith(".localhost") || raw.endsWith(".sapienceresto.com")) {
    return "Please enter your own external domain (not localhost or sapienceresto.com).";
  }
  if (!DOMAIN_RE.test(raw)) {
    return "Enter a valid domain hostname (e.g. orders.myrestaurant.com).";
  }
  return null;
}

export function validateHexColor(val, label = "Color") {
  const s = String(val || "").trim();
  if (!HEX_RE.test(s)) return `${label} must be a valid 6-digit hex color (e.g. #8A370F).`;
  return null;
}

export function validatePin4(val, { required = false, label = "PIN" } = {}) {
  const s = String(val || "").trim();
  if (!s) return required ? `${label} is required.` : null;
  if (!PIN4_RE.test(s)) return `${label} must be exactly 4 digits (e.g. 1234).`;
  return null;
}

export function validateOtp6(val) {
  const s = String(val || "").trim();
  if (!OTP6_RE.test(s)) return "Enter the 6-digit numeric verification code.";
  return null;
}

export function validateMoney(val, label = "Amount", { min = 0, max = 100000, required = true } = {}) {
  const s = String(val ?? "").trim();
  if (s === "") return required ? `${label} is required.` : null;
  const num = Number(s);
  if (!Number.isFinite(num)) return `${label} must be a valid number.`;
  if (num < min) return `${label} must be at least ${min}.`;
  if (num > max) return `${label} cannot exceed ${max}.`;
  return null;
}

export function validateNonPastDate(isoDateStr, label = "Date") {
  const s = String(isoDateStr || "").trim();
  if (!s) return `${label} is required.`;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return `${label} must be a valid date.`;
  const today = todayIsoLocal();
  if (s < today) return `${label} cannot be in the past.`;
  return null;
}

export function validateHttpUrl(val, label = "URL", { required = false } = {}) {
  const s = String(val || "").trim();
  if (!s) return required ? `${label} is required.` : null;
  if (!/^https?:\/\/[^\s]+$/i.test(s) && !s.startsWith("/")) {
    return `${label} must start with https://, http://, or /`;
  }
  return null;
}

export function validateStripeAccountId(val, { required = false } = {}) {
  const s = String(val || "").trim();
  if (!s) return required ? "Stripe Connected Account ID is required." : null;
  if (!/^acct_[A-Za-z0-9]{8,40}$/.test(s)) {
    return "Stripe Account ID must start with acct_ (e.g. acct_1Nxxxx...).";
  }
  return null;
}
