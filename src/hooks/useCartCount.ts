import { useEffect } from 'react';

import {
  subscribeToCartChanges,
} from '@shop/shared-contracts';

import { headerStore } from '../store';
import { setCartCount } from '../store/headerSlice';

const CART_STORAGE_KEY = 'shop-cart';

function getStoredCartCount() {
  try {
    const items = JSON.parse(
      localStorage.getItem(CART_STORAGE_KEY) || '[]'
    ) as { quantity: number }[];

    return items.reduce(
      (total, item) => total + item.quantity,
      0
    );
  } catch {
    return 0;
  }
}

export function useCartCount() {

  useEffect(() => {
    const unsubscribe = subscribeToCartChanges((payload) => {
      headerStore.dispatch(
        setCartCount(payload.totalItems)
      );
    });

    headerStore.dispatch(
      setCartCount(getStoredCartCount())
    );

    return unsubscribe;
  }, []);

}