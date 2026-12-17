import productsRaw from '../data/products.json';
import { useCartStore } from '../store/cartStore';
import { useOrderStore } from '../store/orderStore';
import { useStockStore } from '../store/stockStore';
import type { CartLine, Order, PaymentPreference, Product } from '../types';

export interface PlaceOrderPayload {
  lines: CartLine[];
  customer: {
    name: string;
    phone: string;
    email?: string;
  };
  delivery: {
    city: string;
    area: string;
    address: string;
    notes?: string;
  };
  installationRequested: boolean;
  paymentPreference: PaymentPreference;
}

function generateOrderId(): string {
  const digits = Math.floor(100000 + Math.random() * 900000);
  return `SZ-DEMO-${digits}`;
}

function delay(ms = 240): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function placeOrder(payload: PlaceOrderPayload): Promise<Order> {
  await delay(240);

  if (!payload.lines.length) {
    throw new Error('Cannot place an order with an empty cart.');
  }

  const catalogMap = new Map<string, Product>(
    (productsRaw as Product[]).map((p) => [p.id, p]),
  );
  const stockStore = useStockStore.getState();

  const orderLines = payload.lines.map((line) => {
    const product = catalogMap.get(line.productId);
    if (!product) {
      throw new Error(`Product ${line.productId} not found.`);
    }
    const available = stockStore.getAvailableStock(product.id, product.stockQty);
    if (available < line.qty) {
      throw new Error(
        `Requested quantity (${line.qty}) for ${product.name} exceeds available stock (${available}).`,
      );
    }
    return {
      productId: product.id,
      name: product.name,
      unitPrice: product.price,
      qty: line.qty,
      installationRequested: line.installationRequested,
    };
  });

  const subtotal = orderLines.reduce((sum, l) => sum + l.unitPrice * l.qty, 0);

  const order: Order = {
    id: generateOrderId(),
    createdAt: new Date().toISOString(),
    lines: orderLines,
    subtotal,
    customer: {
      name: payload.customer.name.trim(),
      phone: payload.customer.phone.trim(),
      email: payload.customer.email?.trim() || undefined,
    },
    delivery: {
      city: payload.delivery.city.trim(),
      area: payload.delivery.area.trim(),
      address: payload.delivery.address.trim(),
      notes: payload.delivery.notes?.trim() || undefined,
    },
    installationRequested: payload.installationRequested,
    paymentPreference: payload.paymentPreference,
    status: 'received',
  };

  for (const line of order.lines) {
    stockStore.decrement(line.productId, line.qty);
  }

  useOrderStore.getState().saveOrder(order);
  useCartStore.getState().clear();

  return order;
}

export async function getOrder(id: string): Promise<Order | null> {
  await delay(160);
  return useOrderStore.getState().getOrder(id) ?? null;
}

export function resetAllDemoData(): void {
  useCartStore.getState().clear();
  useOrderStore.getState().clear();
  useStockStore.getState().reset();
}
