import { brands } from '../data/brands';
import { categories } from '../data/categories';
import { categoryImages } from '../data/media';
import productsRaw from '../data/products.json';
import { useStockStore } from '../store/stockStore';
import type { Brand, Category, Product } from '../types';

export type SortOption = 'featured' | 'price_asc' | 'price_desc' | 'name_asc';

export interface ProductFilters {
  category?: string;
  brands?: string[];
  minPrice?: number;
  maxPrice?: number;
  capacity?: number;
  inStockOnly?: boolean;
  query?: string;
  sort?: SortOption;
  page?: number;
  pageSize?: number;
}

export interface ProductListResult {
  items: Product[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  priceBounds: { min: number; max: number };
}

function simulateLatency<T>(value: T, ms = 180): Promise<T> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(value), ms);
  });
}

function hydrateProduct(raw: Product): Product {
  const stockQty = useStockStore.getState().getAvailableStock(raw.id, raw.stockQty);
  const resolvedImage = categoryImages[raw.image] ?? categoryImages[raw.categorySlug] ?? '';
  return {
    ...raw,
    stockQty,
    image: resolvedImage,
    gallery: resolvedImage ? [resolvedImage] : [],
  };
}

function getAllHydrated(): Product[] {
  return (productsRaw as Product[]).map(hydrateProduct);
}

export function getPriceBounds(): { min: number; max: number } {
  const prices = (productsRaw as Product[]).map((p) => p.price);
  if (prices.length === 0) return { min: 0, max: 0 };
  return {
    min: Math.min(...prices),
    max: Math.max(...prices),
  };
}

export function getAvailableCapacities(): number[] {
  const set = new Set<number>();
  for (const p of productsRaw as Product[]) {
    if (typeof p.capacityTon === 'number' && !Number.isNaN(p.capacityTon)) {
      set.add(p.capacityTon);
    }
  }
  return Array.from(set).sort((a, b) => a - b);
}

export async function getProducts(filters: ProductFilters = {}): Promise<ProductListResult> {
  const all = getAllHydrated();
  const priceBounds = getPriceBounds();

  let filtered = all;

  if (filters.category) {
    filtered = filtered.filter((p) => p.categorySlug === filters.category);
  }

  if (filters.brands && filters.brands.length > 0) {
    const brandSet = new Set(filters.brands);
    filtered = filtered.filter((p) => brandSet.has(p.brandId));
  }

  if (typeof filters.minPrice === 'number' && !Number.isNaN(filters.minPrice)) {
    filtered = filtered.filter((p) => p.price >= filters.minPrice!);
  }

  if (typeof filters.maxPrice === 'number' && !Number.isNaN(filters.maxPrice)) {
    filtered = filtered.filter((p) => p.price <= filters.maxPrice!);
  }

  if (typeof filters.capacity === 'number' && !Number.isNaN(filters.capacity)) {
    filtered = filtered.filter((p) => p.capacityTon === filters.capacity);
  }

  if (filters.inStockOnly) {
    filtered = filtered.filter((p) => p.stockQty > 0);
  }

  if (filters.query && filters.query.trim().length > 0) {
    const q = filters.query.trim().toLowerCase();
    const brandNameMap = new Map(brands.map((b) => [b.id, b.name.toLowerCase()]));
    const catNameMap = new Map(categories.map((c) => [c.slug, c.name.toLowerCase()]));
    filtered = filtered.filter((p) => {
      const brandName = brandNameMap.get(p.brandId) ?? '';
      const catName = catNameMap.get(p.categorySlug) ?? '';
      return (
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        brandName.includes(q) ||
        catName.includes(q)
      );
    });
  }

  const sort = filters.sort ?? 'featured';
  const sorted = [...filtered].sort((a, b) => {
    switch (sort) {
      case 'price_asc':
        return a.price - b.price;
      case 'price_desc':
        return b.price - a.price;
      case 'name_asc':
        return a.name.localeCompare(b.name);
      case 'featured':
      default: {
        const featDiff = Number(Boolean(b.featured)) - Number(Boolean(a.featured));
        if (featDiff !== 0) return featDiff;
        return a.name.localeCompare(b.name);
      }
    }
  });

  const pageSize = filters.pageSize ?? 12;
  const total = sorted.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const page = Math.min(Math.max(1, filters.page ?? 1), totalPages);
  const start = (page - 1) * pageSize;
  const items = sorted.slice(start, start + pageSize);

  return simulateLatency({
    items,
    total,
    page,
    pageSize,
    totalPages,
    priceBounds,
  });
}

export async function getFeaturedProducts(limit = 8): Promise<Product[]> {
  const all = getAllHydrated();
  const featured = all.filter((p) => p.featured).slice(0, limit);
  return simulateLatency(featured, 160);
}

export async function getProduct(slug: string): Promise<Product | null> {
  const all = getAllHydrated();
  const found = all.find((p) => p.slug === slug) ?? null;
  return simulateLatency(found, 160);
}

export async function getProductsByIds(ids: string[]): Promise<Product[]> {
  const all = getAllHydrated();
  const idSet = new Set(ids);
  return simulateLatency(
    all.filter((p) => idSet.has(p.id)),
    150,
  );
}

export async function getRelated(productId: string, limit = 4): Promise<Product[]> {
  const all = getAllHydrated();
  const target = all.find((p) => p.id === productId);
  if (!target) return simulateLatency([], 150);
  const related = all
    .filter((p) => p.categorySlug === target.categorySlug && p.id !== target.id)
    .slice(0, limit);
  return simulateLatency(related, 160);
}

export function getBrandById(brandId: string): Brand | undefined {
  return brands.find((b) => b.id === brandId);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
