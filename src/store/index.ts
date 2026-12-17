import { configureStore } from '@reduxjs/toolkit';

import headerReducer from './headerSlice';

export const headerStore = configureStore({
  reducer: {
    header: headerReducer,
  },
});