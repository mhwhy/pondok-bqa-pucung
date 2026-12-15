export function normalizePhoneNumber(rawPhone = "") {
  const digits = String(rawPhone).replace(/\D/g, "");
  if (!digits) return "";
  if (digits.startsWith("0")) return "62" + digits.slice(1);
  if (digits.startsWith("8")) return "62" + digits;
  return digits;
}

export function buildWhatsAppUrl(phone, customMessage) {
  const cleanPhone = normalizePhoneNumber(phone);
  if (!cleanPhone) return "#";
  const text = encodeURIComponent(
    customMessage ||
      "Assalamu'alaikum Admin Pondok BQA Pucung, saya ingin bertanya informasi pendaftaran santri baru."
  );
  return `https://wa.me/${cleanPhone}?text=${text}`;
}