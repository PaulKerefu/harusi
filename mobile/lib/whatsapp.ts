export function buildWhatsAppShareUrl(phone: string, message: string) {
  const normalized = phone.replace(/\D/g, '');
  return `https://wa.me/${normalized}?text=${encodeURIComponent(message)}`;
}

