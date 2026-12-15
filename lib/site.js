// Single source of truth for contact details.
// Override with env vars (.env.local / Vercel) — NEXT_PUBLIC_* values are inlined at build time.
export const CONTACT = {
  brand: process.env.NEXT_PUBLIC_BRAND || "Webscape",
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "+91 90000 00000",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@webscape.dev",
  // WhatsApp number: country code + number, digits only (no + or spaces)
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || "919000000000",
  addressLines: (process.env.NEXT_PUBLIC_ADDRESS || "Webscape Studio;Your Street, Your City;India").split(";"),
  hours: process.env.NEXT_PUBLIC_HOURS || "Mon–Sat, 9am–6pm IST",
};

const digits = (s) => String(s).replace(/[^\d+]/g, "");

// tel: opens the dialer on phones (and the default calling app on desktop, if one is set up)
export const telHref = () => `tel:${digits(CONTACT.phone)}`;

// mailto: opens the visitor's default mail app
export const mailHref = (subject = "", body = "") => {
  const q = [];
  if (subject) q.push(`subject=${encodeURIComponent(subject)}`);
  if (body) q.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${CONTACT.email}${q.length ? "?" + q.join("&") : ""}`;
};

// wa.me opens the WhatsApp app on phones and WhatsApp Web / Desktop on computers
export const waHref = (text = "") =>
  `https://wa.me/${String(CONTACT.whatsapp).replace(/\D/g, "")}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

const addr = () => CONTACT.addressLines.join(", ");
export const mapsHref = () => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addr())}`;
export const directionsHref = () => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(addr())}`;

// Web-mail compose links — work in any browser even when no desktop mail app is installed.
export const gmailHref = (subject = "", body = "") =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CONTACT.email)}${subject ? `&su=${encodeURIComponent(subject)}` : ""}${body ? `&body=${encodeURIComponent(body)}` : ""}`;
export const outlookHref = (subject = "", body = "") =>
  `https://outlook.live.com/mail/0/deeplink/compose?to=${encodeURIComponent(CONTACT.email)}${subject ? `&subject=${encodeURIComponent(subject)}` : ""}${body ? `&body=${encodeURIComponent(body)}` : ""}`;
