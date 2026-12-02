import type { Product } from './types.js';

export function calculateTotal(products: Product[]): number {
  return products.reduce((sum, product) => sum + product.price, 0);
}
