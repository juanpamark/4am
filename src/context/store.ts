import { createContext, useContext } from 'react';
import type { Product } from '../data/catalog';
import type { CartItem, CustomerDetails } from '../types/order';

export interface StoreContextValue {
  cart: CartItem[];
  customer: CustomerDetails;
  drawerOpen: boolean;
  toast: string | null;
  subtotal: number;
  totalUnits: number;
  productQuantities: Record<string, number>;
  openDrawer: () => void;
  closeDrawer: () => void;
  updateCustomer: (patch: Partial<CustomerDetails>) => void;
  addProduct: (product: Product, qty?: number) => void;
  quickAddProductById: (productId: string) => void;
  adjustProductQuantity: (productId: string, delta: number) => void;
  updateCartQty: (key: string, delta: number) => void;
  removeCartItem: (key: string) => void;
  clearCart: () => void;
}

export const StoreContext = createContext<StoreContextValue | null>(null);

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
