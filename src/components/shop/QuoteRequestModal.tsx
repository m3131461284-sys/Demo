import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { isValidPakistanPhone } from '../../lib/validation';
import { submitEnquiry } from '../../services/contactService';
import type { Product } from '../../types';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Modal } from '../ui/Modal';

const quoteSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.'),
  phone: z
    .string()
    .trim()
    .refine(
      isValidPakistanPhone,
      'Enter a valid Pakistan mobile number (e.g. 03xx-xxxxxxx or +923xxxxxxxxx).',
    ),
  message: z.string().trim().min(5, 'Please share brief project details.'),
});

type QuoteFormValues = z.infer<typeof quoteSchema>;

interface QuoteRequestModalProps {
  product: Product | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function QuoteRequestModal({ product, open, onOpenChange }: QuoteRequestModalProps) {
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteSchema),
    defaultValues: { name: '', phone: '', message: '' },
  });

  useEffect(() => {
    if (!open) {
      setSubmittedRef(null);
      reset();
    }
  }, [open, reset]);

  const onSubmit = async (values: QuoteFormValues) => {
    const res = await submitEnquiry({
      type: 'quote',
      name: values.name,
      phone: values.phone,
      productName: product?.name,
      productSku: product?.sku,
      message: values.message,
    });
    setSubmittedRef(res.id);
  };

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title="Request a quote"
      description={
        product
          ? `${product.name} (${product.sku}) — Demo enquiry`
          : 'Share your project requirements with Split Zone.'
      }
    >
      {submittedRef ? (
        <div className="space-y-4 py-2">
          <div className="flex items-start gap-3 rounded-xl bg-sz-mist p-4 text-sz-navy">
            <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-sz-mid" aria-hidden="true" />
            <div>
              <p className="m-0 font-semibold text-sz-deep">Demo quote enquiry recorded</p>
              <p className="mt-1 mb-0 text-sm">
                Reference: <span className="font-semibold">{submittedRef}</span>. In a live store,
                Split Zone would contact you to review zone loads and project scope.
              </p>
            </div>
          </div>
          <Button onClick={() => onOpenChange(false)} className="w-full">
            Close
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
          <Input
            label="Full name"
            required
            placeholder="Your name"
            error={errors.name?.message}
            {...register('name')}
          />
          <Input
            label="Mobile number"
            required
            type="tel"
            placeholder="0300-0000000"
            error={errors.phone?.message}
            {...register('phone')}
          />
          <div className="space-y-1.5">
            <label htmlFor="quote-project-details" className="block text-sm font-semibold text-sz-deep">
              Project details <span className="text-sz-red">*</span>
            </label>
            <textarea
              id="quote-project-details"
              rows={4}
              placeholder="City, building type, approximate number of zones or floors..."
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'quote-project-details-error' : undefined}
              className={`w-full rounded-xl border bg-sz-white px-3.5 py-2.5 text-base text-sz-navy placeholder:text-sz-navy/50 ${
                errors.message ? 'border-sz-red' : 'border-sz-mid/30 focus:border-sz-mid'
              }`}
              {...register('message')}
            />
            {errors.message && (
              <p
                id="quote-project-details-error"
                role="alert"
                className="m-0 text-xs font-semibold text-sz-red"
              >
                {errors.message.message}
              </p>
            )}
          </div>
          <p className="m-0 text-xs text-sz-navy/75">
            Demo form: no data is sent to a server.
          </p>
          <div className="flex justify-end gap-3 pt-1">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Submitting...' : 'Submit quote request'}
            </Button>
          </div>
        </form>
      )}
    </Modal>
  );
}
