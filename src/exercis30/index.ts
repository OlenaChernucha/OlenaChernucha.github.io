import { calculateTotal } from './order.js';
import type { Product } from './types.js';

const products: Product[] = [
  { id: 1, title: 'Ноутбук', price: 25000 },
  { id: 2, title: 'Миша', price: 500 },
  { id: 3, title: 'Клавіатура', price: 1500 },
];

console.log(calculateTotal(products)); // 27000
