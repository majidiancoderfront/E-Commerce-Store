import { Product } from '@/types';

export function sanitizeInput(input: string): string {
  return input
    .trim()
    .replace(/[<>]/g, '')
    .substring(0, 500);
}

export function validateProductId(id: unknown): number | null {
  const numId = typeof id === 'string' ? parseInt(id, 10) : id;
  if (typeof numId === 'number' && !isNaN(numId) && numId > 0) {
    return numId;
  }
  return null;
}

export function validateQuantity(quantity: number): number {
  if (typeof quantity !== 'number' || isNaN(quantity)) {
    return 1;
  }
  if (quantity < 1) {
    return 1;
  }
  if (quantity > 100) {
    return 100;
  }
  return Math.floor(quantity);
}

export function isValidProduct(product: unknown): product is Product {
  if (!product || typeof product !== 'object') {
    return false;
  }

  const p = product as Partial<Product>;
  return (
    typeof p.id === 'number' &&
    typeof p.title === 'string' &&
    typeof p.price === 'number' &&
    typeof p.description === 'string' &&
    typeof p.category === 'string' &&
    typeof p.image === 'string' &&
    p.price >= 0
  );
}

