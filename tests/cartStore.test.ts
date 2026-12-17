import { beforeEach, describe, expect, it } from 'vitest';
import productsRaw from '../src/data/products.json';
import { selectCartCount, selectCartSubtotal, useCartStore } from '../src/store/cartStore';
import { useStockStore } from '../src/store/stockStore';
import type { Product } from '../src/types';

const products = productsRaw as Product[];

describe('cartStore', () => {
  beforeEach(() => {
    useCartStore.getState().clear();
    useStockStore.getState().reset();
  });

  it('adds an in-stock product and computes count & subtotal', () => {
    const item = products.find((p) => p.id === 'sz-demo-0001')!;
    const result = useCartStore.getState().add(item.id, 2, true);
    expect(result).toEqual({ addedQty: 2, clamped: false });

    const lines = useCartStore.getState().lines;
    expect(selectCartCount(lines)).toBe(2);
    expect(
      selectCartSubtotal(lines, (id) => products.find((p) => p.id === id)?.price ?? 0),
    ).toBe(item.price * 2);
    expect(lines[0]?.installationRequested).toBe(true);
  });

  it('clamps quantity to available stock when adding or updating', () => {
    // sz-demo-0004 has stockQty: 4
    const lowItem = products.find((p) => p.id === 'sz-demo-0004')!;
    const addRes = useCartStore.getState().add(lowItem.id, 10);
    expect(addRes.addedQty).toBe(lowItem.stockQty);
    expect(addRes.clamped).toBe(true);
    expect(useCartStore.getState().lines[0]?.qty).toBe(lowItem.stockQty);

    const updated = useCartStore.getState().setQty(lowItem.id, 99);
    expect(updated).toBe(lowItem.stockQty);
  });

  it('does not add out-of-stock or quote-only products', () => {
    // sz-demo-0005 has stockQty: 0
    const oosRes = useCartStore.getState().add('sz-demo-0005', 1);
    expect(oosRes.addedQty).toBe(0);

    // sz-demo-0017 is VRF (purchaseMode: quote)
    const quoteRes = useCartStore.getState().add('sz-demo-0017', 1);
    expect(quoteRes.addedQty).toBe(0);
    expect(useCartStore.getState().lines).toHaveLength(0);
  });

  it('removes a product and clamps lines after stock decrements', () => {
    useCartStore.getState().add('sz-demo-0001', 5);
    useCartStore.getState().add('sz-demo-0002', 2);
    useCartStore.getState().remove('sz-demo-0002');
    expect(useCartStore.getState().lines).toHaveLength(1);

    // Simulate stock dropping below cart qty
    useStockStore.getState().decrement('sz-demo-0001', 12); // remaining: 14 - 12 = 2
    const clampedIds = useCartStore.getState().clampAllToStock();
    expect(clampedIds).toEqual(['sz-demo-0001']);
    expect(useCartStore.getState().lines[0]?.qty).toBe(2);
  });
});
