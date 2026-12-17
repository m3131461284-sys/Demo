import { beforeEach, describe, expect, it } from 'vitest';
import { getOrder, placeOrder, resetAllDemoData } from '../src/services/orderService';
import { useCartStore } from '../src/store/cartStore';
import { useStockStore } from '../src/store/stockStore';

describe('orderService', () => {
  beforeEach(() => {
    resetAllDemoData();
  });

  it('places an order, decrements stock, clears cart, and persists order', async () => {
    const initialStock = useStockStore.getState().getAvailableStock('sz-demo-0001');
    useCartStore.getState().add('sz-demo-0001', 2, true);

    const order = await placeOrder({
      lines: useCartStore.getState().lines,
      customer: { name: 'Bilal Khan', phone: '0321-4700533' },
      delivery: { city: 'Lahore', area: 'Model Town', address: 'House 42, Block B' },
      installationRequested: true,
      paymentPreference: 'cash_on_delivery',
    });

    expect(order.id).toMatch(/^SZ-DEMO-\d{6}$/);
    expect(order.subtotal).toBe(165000 * 2);
    expect(useCartStore.getState().lines).toHaveLength(0);
    expect(useStockStore.getState().getAvailableStock('sz-demo-0001')).toBe(initialStock - 2);

    const loaded = await getOrder(order.id);
    expect(loaded?.id).toBe(order.id);

    resetAllDemoData();
    expect(useStockStore.getState().getAvailableStock('sz-demo-0001')).toBe(initialStock);
    expect(await getOrder(order.id)).toBeNull();
  });
});
