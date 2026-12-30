import { formatPrice } from '@/utils/formatPrice'

export const PRICE_ON_REQUEST_LABEL = 'Цена по запросу'

export type ProductPriceInfo = {
  price_on_request?: boolean | null
}

export function isPriceOnRequest(
  product: ProductPriceInfo | null | undefined,
): boolean {
  return !!product?.price_on_request
}

/** Numeric price for cart totals — 0 when price is on request. */
export function getProductUnitPrice(
  product: (ProductPriceInfo & { price?: number | string | null }) | null | undefined,
): number {
  if (isPriceOnRequest(product)) return 0
  return Math.round(Number(product?.price) || 0)
}

/** Formatted price or «Цена по запросу». */
export function formatProductPrice(
  value: number | string | null | undefined,
  product?: ProductPriceInfo | null,
  withCurrency = true,
): string {
  if (isPriceOnRequest(product)) {
    return PRICE_ON_REQUEST_LABEL
  }
  const formatted = formatPrice(Number(value) || 0)
  return withCurrency ? `${formatted} руб.` : formatted
}
