import { company } from '../config/company';

/**
 * Formats a Pakistani local mobile number (e.g. "03xx-xxxxxxx") into a wa.me URL.
 * Strips non-digits, removes leading zero, and prefixes country code 92.
 */
export function whatsappLink(message?: string, phone: string = company.phones.whatsapp): string {
  const digits = phone.replace(/\D/g, '');
  const normalized = digits.startsWith('92')
    ? digits
    : digits.startsWith('0')
      ? `92${digits.slice(1)}`
      : `92${digits}`;

  const base = `https://wa.me/${normalized}`;
  if (!message || message.trim().length === 0) {
    return base;
  }
  return `${base}?text=${encodeURIComponent(message.trim())}`;
}
