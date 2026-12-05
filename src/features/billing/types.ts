export type CheckoutProvider = "stripe" | "paypal";

export interface CoinPackage {
  id: number;
  baseCoins?: number;
  bonusCoins?: number;
  coins: number;
  priceCents: number;
}

export interface ShopPackagesResponse {
  packages: CoinPackage[];
}

export interface CheckoutItem {
  packageId: number;
  quantity: number;
}

export interface CheckoutResponse {
  success: boolean;
  provider?: CheckoutProvider;
  sessionId?: string;
  url?: string;
  error?: string;
}

export interface InvoiceLineItem {
  description: string;
  quantity: number;
  unitPriceCents: number;
  totalPriceCents: number;
  coins: number;
}

export interface Invoice {
  id: number;
  invoiceNumber: string;
  createdAt: string;
  provider: string;
  currency: string;
  totalCents: number;
  totalCoins: number;
  items: InvoiceLineItem[];
}

export interface InvoicesResponse {
  success: boolean;
  invoices: Invoice[];
  total: number;
  page: number;
  totalPages: number;
  error?: string;
}
