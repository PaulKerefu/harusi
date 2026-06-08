export function normalizeTanzaniaPhone(phone: string) {
  const digits = phone.replace(/\D/g, '');

  if (digits.startsWith('255')) {
    return `+${digits}`;
  }

  if (digits.startsWith('0')) {
    return `+255${digits.slice(1)}`;
  }

  return phone;
}

