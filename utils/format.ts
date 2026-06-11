import { INDIA_CONFIG } from '@/constants/india';

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat(INDIA_CONFIG.locale, {
    style: 'currency',
    currency: INDIA_CONFIG.currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatINR(amount: number): string {
  if (amount >= 10000000) return `${INDIA_CONFIG.currencySymbol}${(amount / 10000000).toFixed(2)} Cr`;
  if (amount >= 100000) return `${INDIA_CONFIG.currencySymbol}${(amount / 100000).toFixed(2)} L`;
  return formatCurrency(amount);
}

export function formatIndianPhone(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.length === 10) {
    return `${INDIA_CONFIG.countryCode} ${digits.slice(0, 5)} ${digits.slice(5)}`;
  }
  return phone;
}

export function formatRating(rating: number): string {
  return rating.toFixed(1);
}

export function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const remaining = minutes % 60;
  return remaining > 0 ? `${hours}h ${remaining}m` : `${hours}h`;
}

export function getInitials(firstName: string, lastName: string): string {
  return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
}

export function getDisplayName(firstName: string, lastName: string): string {
  return `${firstName} ${lastName}`.trim();
}

export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength)}...`;
}

export function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}
