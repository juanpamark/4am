import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { getProductById, type Product, UNKNOWN_LOCALIDAD } from '../data/catalog';
import {
  type CartItem,
  type CustomerDetails,
  getCartSubtotal,
  getTotalUnits,
} from '../types/order';
import { StoreContext, type StoreContextValue } from './store';

const CART_STORAGE_KEY = 'fouram_cart_v1';
const CUSTOMER_STORAGE_KEY = 'fouram_customer_v1';

const DEFAULT_CUSTOMER: CustomerDetails = {
  deliveryMode: 'domicilio',
  name: '',
  phone: '',
  localidad: UNKNOWN_LOCALIDAD,
  barrio: '',
  address: '',
  pickupTime: '',
  notes: '',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => readStorage(CART_STORAGE_KEY, []));
  const [customer, setCustomer] = useState<CustomerDetails>(() => ({
    ...DEFAULT_CUSTOMER,
    ...readStorage<Partial<CustomerDetails>>(CUSTOMER_STORAGE_KEY, {}),
  }));
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CUSTOMER_STORAGE_KEY, JSON.stringify(customer));
    } catch {
      // ignore storage errors
    }
  }, [customer]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 2400);
  }, []);

  const openDrawer = useCallback(() => setDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  const updateCustomer = useCallback((patch: Partial<CustomerDetails>) => {
    setCustomer((prev) => ({ ...prev, ...patch }));
  }, []);

  const addProduct = useCallback(
    (product: Product, qty = 1) => {
      if (qty <= 0) return;
      const key = `product:${product.id}`;
      setCart((prev) => {
        const idx = prev.findIndex((item) => item.key === key);
        if (idx >= 0) {
          const next = [...prev];
          next[idx] = { ...next[idx], quantity: next[idx].quantity + qty };
          return next;
        }
        return [
          ...prev,
          {
            key,
            productId: product.id,
            slug: product.slug,
            name: product.name,
            unitPrice: product.price,
            quantity: qty,
            image: product.image,
          },
        ];
      });
      showToast(
        qty > 1
          ? `Agregaste ${qty} × ${product.name}`
          : `Agregaste ${product.name} a tu carrito`
      );
    },
    [showToast]
  );

  const quickAddProductById = useCallback(
    (productId: string) => {
      const product = getProductById(productId);
      if (product) addProduct(product, 1);
    },
    [addProduct]
  );

  const adjustProductQuantity = useCallback(
    (productId: string, delta: number) => {
      const key = `product:${productId}`;
      setCart((prev) => {
        const idx = prev.findIndex((item) => item.key === key);
        if (idx < 0) {
          if (delta <= 0) return prev;
          const product = getProductById(productId);
          if (!product) return prev;
          return [
            ...prev,
            {
              key,
              productId: product.id,
              slug: product.slug,
              name: product.name,
              unitPrice: product.price,
              quantity: delta,
              image: product.image,
            },
          ];
        }
        const nextQty = prev[idx].quantity + delta;
        if (nextQty <= 0) {
          return prev.filter((item) => item.key !== key);
        }
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: nextQty };
        return next;
      });
    },
    []
  );

  const updateCartQty = useCallback((key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeCartItem = useCallback((key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const subtotal = useMemo(() => getCartSubtotal(cart), [cart]);
  const totalUnits = useMemo(() => getTotalUnits(cart), [cart]);

  const productQuantities = useMemo(() => {
    const map: Record<string, number> = {};
    for (const item of cart) {
      map[item.productId] = (map[item.productId] ?? 0) + item.quantity;
    }
    return map;
  }, [cart]);

  const value = useMemo<StoreContextValue>(
    () => ({
      cart,
      customer,
      drawerOpen,
      toast,
      subtotal,
      totalUnits,
      productQuantities,
      openDrawer,
      closeDrawer,
      updateCustomer,
      addProduct,
      quickAddProductById,
      adjustProductQuantity,
      updateCartQty,
      removeCartItem,
      clearCart,
    }),
    [
      cart,
      customer,
      drawerOpen,
      toast,
      subtotal,
      totalUnits,
      productQuantities,
      openDrawer,
      closeDrawer,
      updateCustomer,
      addProduct,
      quickAddProductById,
      adjustProductQuantity,
      updateCartQty,
      removeCartItem,
      clearCart,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};
