import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useForm, type FieldErrors } from 'react-hook-form';
import { Navigate, useNavigate } from 'react-router-dom';
import { AnimatedNumber } from '../components/motion/AnimatedNumber';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Checkbox } from '../components/ui/Checkbox';
import { Input } from '../components/ui/Input';
import { SeoHead } from '../components/ui/SeoHead';
import { siteCopy } from '../data/copy';
import { formatPrice } from '../lib/formatPrice';
import { checkoutSchema, type CheckoutFormValues } from '../lib/validation';
import { getProductsByIds } from '../services/catalogueService';
import { placeOrder } from '../services/orderService';
import { selectCartSubtotal, useCartStore } from '../store/cartStore';
import type { Product } from '../types';

export default function Checkout() {
  const lines = useCartStore((s) => s.lines);
  const navigate = useNavigate();

  const [productsById, setProductsById] = useState<Map<string, Product>>(new Map());
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [shakeTick, setShakeTick] = useState(0);

  const anyLineInstall = lines.some((l) => l.installationRequested);

  const {
    register,
    handleSubmit,
    setFocus,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      city: 'Lahore',
      area: '',
      address: '',
      notes: '',
      installationRequested: anyLineInstall,
      paymentPreference: 'cash_on_delivery',
    },
  });

  useEffect(() => {
    if (lines.length === 0) return;
    let active = true;
    getProductsByIds(lines.map((l) => l.productId)).then((items) => {
      if (!active) return;
      setProductsById(new Map(items.map((p) => [p.id, p])));
    });
    return () => {
      active = false;
    };
  }, [lines]);

  if (lines.length === 0) {
    return <Navigate to="/cart" replace />;
  }

  const subtotal = selectCartSubtotal(lines, (id) => productsById.get(id)?.price ?? 0);

  const onInvalid = (formErrors: FieldErrors<CheckoutFormValues>) => {
    setShakeTick((t) => t + 1);
    const firstKey = Object.keys(formErrors)[0] as keyof CheckoutFormValues | undefined;
    if (firstKey) {
      setFocus(firstKey);
    }
  };

  const onSubmit = async (values: CheckoutFormValues) => {
    setSubmitError(null);
    try {
      const order = await placeOrder({
        lines,
        customer: {
          name: values.name,
          phone: values.phone,
          email: values.email || undefined,
        },
        delivery: {
          city: values.city,
          area: values.area,
          address: values.address,
          notes: values.notes || undefined,
        },
        installationRequested: values.installationRequested,
        paymentPreference: values.paymentPreference,
      });
      navigate(`/order-confirmation/${order.id}`, { replace: true });
    } catch (err) {
      setShakeTick((t) => t + 1);
      setSubmitError(err instanceof Error ? err.message : 'Unable to place demo order.');
    }
  };

  return (
    <>
      <SeoHead title="Checkout" />

      <div className="mx-auto max-w-7xl px-4 py-8 md:px-6 md:py-10">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Cart', to: '/cart' },
            { label: 'Checkout' },
          ]}
        />
        <h1 className="mt-2 mb-2 text-sz-deep">Demo checkout</h1>
        <p className="mb-8 text-sm text-sz-navy/85">{siteCopy.microcopy.checkoutHelper}</p>

        <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
          <form
            key={shakeTick}
            onSubmit={handleSubmit(onSubmit, onInvalid)}
            noValidate
            className={`space-y-6 ${shakeTick > 0 ? 'sz-shake' : ''}`}
          >
            {submitError && (
              <div
                role="alert"
                className="rounded-2xl border border-sz-red bg-sz-white p-4 text-sm font-semibold text-sz-red"
              >
                {submitError}
              </div>
            )}

            <Card className="space-y-4">
              <h2 className="m-0 font-display text-lg text-sz-deep">1. Contact details</h2>
              <Input
                label="Full name"
                required
                autoComplete="name"
                placeholder="Your full name"
                error={errors.name?.message}
                {...register('name')}
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <Input
                  label="Mobile number"
                  required
                  type="tel"
                  autoComplete="tel"
                  placeholder="0300-0000000"
                  hint="Accepts 03xx-xxxxxxx or +92 formats"
                  error={errors.phone?.message}
                  {...register('phone')}
                />
                <Input
                  label="Email address (optional)"
                  type="email"
                  autoComplete="email"
                  placeholder="name@example.com"
                  error={errors.email?.message}
                  {...register('email')}
                />
              </div>
            </Card>

            <Card className="space-y-4">
              <h2 className="m-0 font-display text-lg text-sz-deep">2. Delivery &amp; installation</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <Input
                  label="City"
                  required
                  autoComplete="address-level2"
                  error={errors.city?.message}
                  {...register('city')}
                />
                <Input
                  label="Area / locality"
                  required
                  placeholder="e.g. Wahdat Road, Gulberg, DHA"
                  error={errors.area?.message}
                  {...register('area')}
                />
              </div>
              <Input
                label="Full address"
                required
                autoComplete="street-address"
                placeholder="House / plot number, street, block or landmark"
                error={errors.address?.message}
                {...register('address')}
              />
              <div className="space-y-1.5">
                <label htmlFor="checkout-notes" className="block text-sm font-semibold text-sz-deep">
                  Delivery or site notes (optional)
                </label>
                <textarea
                  id="checkout-notes"
                  rows={3}
                  placeholder="Floor level, access notes, or preferred contact time..."
                  className="w-full rounded-xl border border-sz-mid/30 bg-sz-white px-3.5 py-2.5 text-base text-sz-navy placeholder:text-sz-navy/50 focus:border-sz-mid"
                  {...register('notes')}
                />
              </div>
              <Checkbox
                id="checkout-install"
                label="Installation requested"
                description="Split Zone will confirm installation scope and charges before dispatch."
                {...register('installationRequested')}
              />
            </Card>

            <Card className="space-y-4">
              <h2 className="m-0 font-display text-lg text-sz-deep">3. Payment preference</h2>
              <fieldset className="space-y-3 border-0 p-0">
                <legend className="sr-only">Payment preference</legend>
                <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-sz-mid/25 p-4 hover:bg-sz-mist/50">
                  <input
                    type="radio"
                    value="cash_on_delivery"
                    className="mt-1 h-4 w-4 accent-sz-mid"
                    {...register('paymentPreference')}
                  />
                  <span>
                    <span className="block text-sm font-semibold text-sz-deep">
                      Cash on delivery
                    </span>
                    <span className="block text-xs text-sz-navy/75">
                      Demo option. Payment methods to be confirmed by Split Zone.
                    </span>
                  </span>
                </label>

                <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-sz-mid/25 p-4 hover:bg-sz-mist/50">
                  <input
                    type="radio"
                    value="bank_transfer"
                    className="mt-1 h-4 w-4 accent-sz-mid"
                    {...register('paymentPreference')}
                  />
                  <span>
                    <span className="block text-sm font-semibold text-sz-deep">Bank transfer</span>
                    <span className="block text-xs text-sz-navy/75">
                      Demo option. Payment methods to be confirmed by Split Zone.
                    </span>
                  </span>
                </label>
              </fieldset>
              {errors.paymentPreference && (
                <p role="alert" className="m-0 text-xs font-semibold text-sz-red">
                  {errors.paymentPreference.message}
                </p>
              )}
            </Card>

            <Card className="space-y-4">
              <p className="m-0 text-sm font-semibold text-sz-navy">
                This is a demo. No payment is taken.
              </p>
              <Button type="submit" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
                {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                <span>{isSubmitting ? 'Placing demo order...' : 'Place demo order'}</span>
              </Button>
            </Card>
          </form>

          <aside aria-label="Order summary">
            <Card className="sticky top-24 space-y-4">
              <h2 className="m-0 font-display text-xl text-sz-deep">Order summary</h2>
              <ul className="m-0 divide-y divide-sz-mist list-none p-0">
                {lines.map((line) => {
                  const product = productsById.get(line.productId);
                  if (!product) return null;
                  return (
                    <li key={line.productId} className="flex items-start justify-between gap-3 py-3">
                      <div className="min-w-0">
                        <p className="m-0 text-sm font-semibold text-sz-deep">{product.name}</p>
                        <p className="num m-0 text-xs text-sz-navy/75">
                          Qty {line.qty} × {formatPrice(product.price)}
                        </p>
                      </div>
                      <span className="num shrink-0 text-sm font-semibold text-sz-navy">
                        {formatPrice(product.price * line.qty)}
                      </span>
                    </li>
                  );
                })}
              </ul>
              <div className="border-t border-sz-mist pt-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-sm font-semibold text-sz-navy">Subtotal (Sample data)</span>
                  <span className="text-2xl font-bold text-sz-deep">
                    <AnimatedNumber value={subtotal} format={formatPrice} />
                  </span>
                </div>
                <p className="mt-2 mb-0 text-xs text-sz-navy/75">
                  Delivery and installation charges are confirmed by Split Zone after you place your
                  order.
                </p>
              </div>
            </Card>
          </aside>
        </div>
      </div>
    </>
  );
}
