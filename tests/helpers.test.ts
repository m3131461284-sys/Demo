import { describe, expect, it } from 'vitest';
import { credentials, getCredentialValidityText } from '../src/data/credentials';
import { formatPrice } from '../src/lib/formatPrice';
import { stockLabel, stockStatus } from '../src/lib/stockStatus';
import { whatsappLink } from '../src/lib/whatsappLink';

describe('formatPrice', () => {
  it('formats PKR amounts with Rs. prefix', () => {
    expect(formatPrice(165000)).toBe('Rs. 165,000');
    expect(formatPrice(0)).toBe('Rs. 0');
  });
});

describe('stockStatus & stockLabel', () => {
  it('classifies out_of_stock, low_stock (1-5), and in_stock (6+)', () => {
    expect(stockStatus(0)).toBe('out_of_stock');
    expect(stockStatus(1)).toBe('low_stock');
    expect(stockStatus(5)).toBe('low_stock');
    expect(stockStatus(6)).toBe('in_stock');

    expect(stockLabel(0)).toBe('Out of stock');
    expect(stockLabel(3)).toBe('Only 3 left');
    expect(stockLabel(12)).toBe('In stock: 12 units');
  });
});

describe('whatsappLink', () => {
  it('normalizes 03xx numbers to 923xx and encodes message', () => {
    const url = whatsappLink('Hello Split Zone', '0322-4721228');
    expect(url).toBe('https://wa.me/923224721228?text=Hello%20Split%20Zone');
  });

  it('returns base link when message is omitted', () => {
    expect(whatsappLink(undefined, '0322-4721228')).toBe('https://wa.me/923224721228');
  });
});

describe('getCredentialValidityText', () => {
  it('returns printed validity before expiry and fallback wording after expiry', () => {
    const midea = credentials.find((c) => c.id === 'midea-2025-2026')!;
    expect(getCredentialValidityText(midea, new Date('2026-06-15T12:00:00'))).toBe(
      'Valid 1 Jan 2025 to 31 Dec 2026, as printed.',
    );
    expect(getCredentialValidityText(midea, new Date('2027-01-05T12:00:00'))).toBe(
      'Validity printed to 31 Dec 2026; confirm current status with Split Zone.',
    );
  });

  it('keeps historical notice for Hitachi 2023', () => {
    const hitachi = credentials.find((c) => c.id === 'hitachi-2023')!;
    expect(getCredentialValidityText(hitachi, new Date('2026-12-18T12:00:00'))).toBe(
      'Historical dealership certificate (2023); not a statement of current authorization.',
    );
  });
});
