import { z } from 'zod';

/**
 * Validates Pakistani mobile numbers (e.g. 0300-0000000, 03000000000, +923000000000).
 */
export const pakistanPhoneRegex = /^(?:\+?92[\s-]?3\d{2}|03\d{2})[\s-]?\d{7}$/;

export function isValidPakistanPhone(phone: string): boolean {
  return pakistanPhoneRegex.test(phone.trim());
}

export const checkoutSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your full name.'),
  phone: z
    .string()
    .trim()
    .refine(isValidPakistanPhone, 'Enter a valid Pakistan mobile number (e.g. 03xx-xxxxxxx or +923xxxxxxxxx).'),
  email: z
    .string()
    .trim()
    .email('Enter a valid email address.')
    .optional()
    .or(z.literal('')),
  city: z.string().trim().min(2, 'Please enter your city.'),
  area: z.string().trim().min(2, 'Please enter your area or locality.'),
  address: z.string().trim().min(5, 'Please enter your street address.'),
  notes: z.string().trim().max(500, 'Notes must be 500 characters or fewer.').optional().or(z.literal('')),
  installationRequested: z.boolean(),
  paymentPreference: z.enum(['cash_on_delivery', 'bank_transfer'], {
    errorMap: () => ({ message: 'Please select a payment preference.' }),
  }),
});

export type CheckoutFormValues = z.infer<typeof checkoutSchema>;

export const enquirySchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.'),
  phone: z
    .string()
    .trim()
    .refine(isValidPakistanPhone, 'Enter a valid Pakistan mobile number (e.g. 03xx-xxxxxxx or +923xxxxxxxxx).'),
  email: z
    .string()
    .trim()
    .email('Enter a valid email address.')
    .optional()
    .or(z.literal('')),
  subject: z.string().trim().optional().or(z.literal('')),
  serviceOfInterest: z.string().trim().optional().or(z.literal('')),
  message: z.string().trim().min(5, 'Please provide brief details of your requirement.'),
});

export type EnquiryFormValues = z.infer<typeof enquirySchema>;
