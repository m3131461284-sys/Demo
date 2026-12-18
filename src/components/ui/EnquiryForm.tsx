import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useState } from 'react';
import { useForm, type FieldErrors } from 'react-hook-form';
import { siteCopy } from '../../data/copy';
import { enquirySchema, type EnquiryFormValues } from '../../lib/validation';
import { submitEnquiry } from '../../services/contactService';
import { DrawnCheck } from '../motion/DrawnCheck';
import { Button } from './Button';
import { Input } from './Input';
import { Select } from './Select';

interface EnquiryFormProps {
  mode: 'consultation' | 'contact';
  title: string;
  description?: string;
  initialSubject?: string;
  initialMessage?: string;
}

const serviceOptions = [
  { value: 'Commercial systems', label: 'Commercial systems' },
  { value: 'Domestic systems', label: 'Domestic systems' },
  { value: 'Maintenance agreements', label: 'Maintenance agreements' },
  { value: 'Equipment supply', label: 'Equipment supply' },
  { value: 'Copper piping & installation', label: 'Copper piping & installation' },
  { value: 'Heating & refrigeration', label: 'Heating & refrigeration' },
];

export function EnquiryForm({
  mode,
  title,
  description,
  initialSubject = '',
  initialMessage = '',
}: EnquiryFormProps) {
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [shakeTick, setShakeTick] = useState(0);

  const {
    register,
    handleSubmit,
    reset,
    setFocus,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      subject: initialSubject,
      serviceOfInterest: mode === 'consultation' ? 'Commercial systems' : '',
      message: initialMessage,
    },
  });

  useEffect(() => {
    if (initialSubject) setValue('subject', initialSubject);
    if (initialMessage) setValue('message', initialMessage);
  }, [initialSubject, initialMessage, setValue]);

  const onInvalid = (formErrors: FieldErrors<EnquiryFormValues>) => {
    setShakeTick((t) => t + 1);
    const firstKey = Object.keys(formErrors)[0] as keyof EnquiryFormValues | undefined;
    if (firstKey) setFocus(firstKey);
  };

  const onSubmit = async (values: EnquiryFormValues) => {
    const res = await submitEnquiry({
      type: mode,
      name: values.name,
      phone: values.phone,
      email: values.email || undefined,
      subject: values.subject || undefined,
      serviceOfInterest: values.serviceOfInterest || undefined,
      message: values.message,
    });
    setSubmittedId(res.id);
    reset();
  };

  return (
    <div className="rounded-2xl bg-sz-white p-6 shadow-sm ring-1 ring-sz-mid/10 md:p-8">
      <h2 className="m-0 font-display text-xl text-sz-deep sm:text-2xl">{title}</h2>
      {description && <p className="mt-2 mb-0 text-sm text-sz-navy/85">{description}</p>}

      {submittedId ? (
        <div className="mt-6 space-y-4 rounded-2xl bg-sz-mist p-6">
          <div className="flex items-start gap-3">
            <DrawnCheck className="h-8 w-8 shrink-0 text-sz-mid" />
            <div>
              <p className="m-0 font-display text-base text-sz-deep">
                {siteCopy.microcopy.contactSuccess}
              </p>
              <p className="mt-1 mb-0 text-sm text-sz-navy">
                Reference: <span className="num font-semibold">{submittedId}</span>. This is a
                frontend demo; no email has been sent. Please call or WhatsApp Split Zone directly
                for live enquiries.
              </p>
            </div>
          </div>
          <Button variant="outline" size="sm" onClick={() => setSubmittedId(null)}>
            Send another message
          </Button>
        </div>
      ) : (
        <form
          key={shakeTick}
          onSubmit={handleSubmit(onSubmit, onInvalid)}
          noValidate
          className={`mt-6 space-y-4 ${shakeTick > 0 ? 'sz-shake' : ''}`}
        >
          <div className="grid gap-4 sm:grid-cols-2">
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
              hint="Accepts 03xx-xxxxxxx or +92"
              error={errors.phone?.message}
              {...register('phone')}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="Email address (optional)"
              type="email"
              placeholder="name@example.com"
              error={errors.email?.message}
              {...register('email')}
            />
            {mode === 'consultation' ? (
              <Select
                label="Service of interest"
                options={serviceOptions}
                {...register('serviceOfInterest')}
              />
            ) : (
              <Input
                label="Subject (optional)"
                placeholder="Equipment enquiry, site visit, etc."
                {...register('subject')}
              />
            )}
          </div>

          <div className="space-y-1.5">
            <label htmlFor={`enquiry-msg-${mode}`} className="block text-sm font-semibold text-sz-deep">
              Message <span className="text-sz-red">*</span>
            </label>
            <textarea
              id={`enquiry-msg-${mode}`}
              rows={4}
              placeholder="Share your space, city, and air-conditioning requirements..."
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? `enquiry-msg-${mode}-error` : undefined}
              className={`w-full rounded-xl border bg-sz-white px-3.5 py-2.5 text-base text-sz-navy placeholder:text-sz-navy/50 ${
                errors.message ? 'border-sz-red' : 'border-sz-mid/30 focus:border-sz-mid'
              }`}
              {...register('message')}
            />
            {errors.message && (
              <p
                id={`enquiry-msg-${mode}-error`}
                role="alert"
                className="m-0 text-xs font-semibold text-sz-red"
              >
                {errors.message.message}
              </p>
            )}
          </div>

          <p className="m-0 text-xs text-sz-navy/75">
            Demo form: submissions are simulated locally and not sent to a server.
          </p>

          <Button type="submit" size="lg" disabled={isSubmitting}>
            {isSubmitting
              ? 'Sending...'
              : mode === 'consultation'
                ? 'Request consultation'
                : 'Send enquiry'}
          </Button>
        </form>
      )}
    </div>
  );
}
