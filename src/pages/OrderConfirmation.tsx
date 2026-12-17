import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, MessageCircle, Printer } from 'lucide-react';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Button } from '../components/ui/Button';
import { buttonClasses } from '../components/ui/buttonStyles';
import { Card } from '../components/ui/Card';
import { company, DEMO_MODE } from '../config/company';
import { formatPrice } from '../lib/formatPrice';
import { whatsappLink } from '../lib/whatsappLink';
import { getOrder } from '../services/orderService';
import type { Order } from '../types';

export default function OrderConfirmation() {
  const { orderId } = useParams<{ orderId: string }>();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    if (!orderId) {
      setLoading(false);
      return;
    }
    getOrder(orderId).then((found) => {
      if (!active) return;
      setOrder(found);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [orderId]);

  if (loading) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 md:px-6">
        <Card>
          <p className="m-0 text-sz-navy">Loading order confirmation...</p>
        </Card>
      </div>
    );
  }

  if (!order) {
    return (
      <>
        <Helmet>
          <title>Order Not Found | {company.name}</title>
          {DEMO_MODE && <meta name="robots" content="noindex" />}
        </Helmet>
        <div className="mx-auto max-w-3xl px-4 py-16 text-center md:px-6">
          <Card className="space-y-4">
            <h1 className="m-0 text-sz-deep">Order not found</h1>
            <p className="m-0 text-sz-navy">
              No saved demo order matches reference {orderId}. Orders are stored locally in your
              browser and cleared when demo data is reset.
            </p>
            <div className="pt-2">
              <Link to="/shop" className={buttonClasses({ variant: 'primary' })}>
                Continue shopping
              </Link>
            </div>
          </Card>
        </div>
      </>
    );
  }

  const linesSummary = order.lines
    .map((l) => `- ${l.name} x${l.qty} (${formatPrice(l.unitPrice * l.qty)})`)
    .join('\n');

  const waHref = whatsappLink(
    `Hello Split Zone, here is my demo order reference ${order.id}:\n${linesSummary}\nSubtotal (Sample): ${formatPrice(order.subtotal)}\nCity: ${order.delivery.city}, ${order.delivery.area}\nInstallation requested: ${order.installationRequested ? 'Yes' : 'No'}`,
  );

  return (
    <>
      <Helmet>
        <title>Order {order.id} | {company.name}</title>
        {DEMO_MODE && <meta name="robots" content="noindex" />}
      </Helmet>

      <div className="mx-auto max-w-4xl px-4 py-8 md:px-6 md:py-10">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Shop', to: '/shop' },
            { label: `Order ${order.id}` },
          ]}
        />

        <Card className="space-y-6 p-6 md:p-8">
          <div className="flex items-start gap-4 border-b border-sz-mist pb-6">
            <CheckCircle2 className="mt-1 h-9 w-9 shrink-0 text-sz-mid" aria-hidden="true" />
            <div>
              <p className="m-0 text-xs font-semibold uppercase tracking-wide text-sz-mid">
                Demo order received
              </p>
              <h1 className="mt-1 mb-0 text-2xl text-sz-deep sm:text-3xl">
                Order {order.id}
              </h1>
              <p className="mt-2 mb-0 text-sm text-sz-navy">
                What happens next: Split Zone will contact you to confirm availability, delivery and
                installation.
              </p>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-1 text-sm">
              <h2 className="m-0 font-heading text-base text-sz-deep">Customer details</h2>
              <p className="m-0 pt-1 font-semibold text-sz-navy">{order.customer.name}</p>
              <p className="m-0 text-sz-navy">{order.customer.phone}</p>
              {order.customer.email && <p className="m-0 text-sz-navy">{order.customer.email}</p>}
            </div>

            <div className="space-y-1 text-sm">
              <h2 className="m-0 font-heading text-base text-sz-deep">Delivery &amp; preferences</h2>
              <p className="m-0 pt-1 text-sz-navy">
                {order.delivery.address}, {order.delivery.area}, {order.delivery.city}
              </p>
              {order.delivery.notes && (
                <p className="m-0 text-sz-navy/80">Notes: {order.delivery.notes}</p>
              )}
              <p className="m-0 text-sz-navy">
                Installation requested:{' '}
                <span className="font-semibold">
                  {order.installationRequested ? 'Yes' : 'No'}
                </span>
              </p>
              <p className="m-0 text-sz-navy">
                Payment preference:{' '}
                <span className="font-semibold">
                  {order.paymentPreference === 'cash_on_delivery'
                    ? 'Cash on delivery (Demo option)'
                    : 'Bank transfer (Demo option)'}
                </span>
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-sz-mid/20 text-sz-deep">
                  <th className="py-3 pr-4 font-semibold">Item</th>
                  <th className="py-3 px-4 font-semibold">Unit price</th>
                  <th className="py-3 px-4 font-semibold">Qty</th>
                  <th className="py-3 pl-4 text-right font-semibold">Line total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-sz-mist">
                {order.lines.map((line) => (
                  <tr key={line.productId}>
                    <td className="py-3 pr-4 font-semibold text-sz-navy">{line.name}</td>
                    <td className="py-3 px-4 text-sz-navy">{formatPrice(line.unitPrice)}</td>
                    <td className="py-3 px-4 text-sz-navy">{line.qty}</td>
                    <td className="py-3 pl-4 text-right font-semibold text-sz-deep">
                      {formatPrice(line.unitPrice * line.qty)}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t border-sz-mid/20">
                  <td colSpan={3} className="py-4 pr-4 text-right font-semibold text-sz-deep">
                    Subtotal (Sample data)
                  </td>
                  <td className="py-4 pl-4 text-right font-heading text-xl text-sz-deep">
                    {formatPrice(order.subtotal)}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>

          <div className="flex flex-wrap gap-3 border-t border-sz-mist pt-4 print:hidden">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClasses({ variant: 'primary' })}
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Send this order on WhatsApp</span>
            </a>
            <Button variant="outline" onClick={() => window.print()}>
              <Printer className="h-4 w-4" aria-hidden="true" />
              <span>Print</span>
            </Button>
            <Link to="/shop" className={buttonClasses({ variant: 'secondary' })}>
              Continue shopping
            </Link>
          </div>
        </Card>
      </div>
    </>
  );
}
