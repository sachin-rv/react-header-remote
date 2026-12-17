import { useEffect } from "react";
import { useDispatch } from "react-redux";

import { getCart, subscribeToCart } from "../shared/cart-storage";
import { setCartCount } from "../store/headerSlice";
import type { CartItem } from "../shared/cart-storage";

export const useHeaderCartSync = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const updateCount = (items: CartItem[]) => {
      const safeItems = Array.isArray(items) ? items : [];
      const count = safeItems.reduce(
        (total, item) => total + item.quantity,
        0
      );

      dispatch(setCartCount(count));
    };

    updateCount(getCart());

    return subscribeToCart(updateCount);
  }, [dispatch]);
};