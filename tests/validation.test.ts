import { describe, expect, it } from 'vitest';
import { checkoutSchema, isValidPakistanPhone } from '../src/lib/validation';

describe('checkoutSchema & Pakistan phone validation', () => {
  it('accepts valid 03xx and +92 mobile formats', () => {
    expect(isValidPakistanPhone('0322-4721228')).toBe(true);
    expect(isValidPakistanPhone('03214700533')).toBe(true);
    expect(isValidPakistanPhone('+923224721228')).toBe(true);
    expect(isValidPakistanPhone('+92 322 4721228')).toBe(true);
    expect(isValidPakistanPhone('12345')).toBe(false);
  });

  it('validates a complete checkout payload', () => {
    const parsed = checkoutSchema.safeParse({
      name: 'Ahmed Raza',
      phone: '0322-4721228',
      email: '',
      city: 'Lahore',
      area: 'Gulberg III',
      address: 'House 12, Block K',
      notes: '',
      installationRequested: true,
      paymentPreference: 'cash_on_delivery',
    });
    expect(parsed.success).toBe(true);
  });

  it('rejects invalid phone and short address', () => {
    const parsed = checkoutSchema.safeParse({
      name: 'Ahmed Raza',
      phone: '042-37424899',
      email: 'bad-email',
      city: 'Lahore',
      area: 'Gulberg',
      address: '12',
      installationRequested: false,
      paymentPreference: 'bank_transfer',
    });
    expect(parsed.success).toBe(false);
    if (!parsed.success) {
      const fields = parsed.error.issues.map((i) => i.path[0]);
      expect(fields).toContain('phone');
      expect(fields).toContain('email');
      expect(fields).toContain('address');
    }
  });
});
