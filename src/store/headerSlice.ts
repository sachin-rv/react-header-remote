import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

interface HeaderState {
  cartCount: number;
}

const initialState: HeaderState = {
  cartCount: 0,
};

const headerSlice = createSlice({
  name: 'header',
  initialState,
  reducers: {
    setCartCount(
      state,
      action: PayloadAction<number>
    ) {
      state.cartCount = action.payload;
    },
  },
});

export const { setCartCount } =
  headerSlice.actions;

export default headerSlice.reducer;