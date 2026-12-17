export type StockStatus = 'in_stock' | 'low_stock' | 'out_of_stock';

export type PurchaseMode = 'cart' | 'quote';

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  brandId: string;
  categorySlug: string;
  summary: string;
  description: string;
  image: string;
  gallery?: string[];
  price: number;
  stockQty: number;
  capacityTon?: number;
  purchaseMode: PurchaseMode;
  featured?: boolean;
  isSample: true;
}

export interface Category {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  idealApplications: string;
  selectionConsiderations: string;
  image: string;
  imageCaption: string;
  pdfPage: number;
}

export interface Brand {
  id: string;
  name: string;
  descriptor: string;
}

export interface CartLine {
  productId: string;
  qty: number;
  installationRequested?: boolean;
}

export type PaymentPreference = 'cash_on_delivery' | 'bank_transfer';

export interface OrderLine {
  productId: string;
  name: string;
  unitPrice: number;
  qty: number;
  installationRequested?: boolean;
}

export interface Order {
  id: string;
  createdAt: string;
  lines: OrderLine[];
  subtotal: number;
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
  // TODO(owner): confirm accepted methods
  paymentPreference: PaymentPreference;
  status: 'received';
}

export interface EnquiryPayload {
  type: 'contact' | 'consultation' | 'quote';
  name: string;
  phone: string;
  email?: string;
  subject?: string;
  serviceOfInterest?: string;
  productName?: string;
  productSku?: string;
  message: string;
}

export interface EnquiryResponse {
  id: string;
  createdAt: string;
  payload: EnquiryPayload;
}

export interface CredentialRecord {
  id: string;
  title: string;
  brandOrOrg: string;
  subtitle: string;
  image: string;
  caption: string;
  validFrom?: string;
  validUntil?: string;
  printedDateLabel?: string;
  isHistorical?: boolean;
  historicalNote?: string;
}
