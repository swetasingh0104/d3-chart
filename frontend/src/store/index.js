import { configureStore } from '@reduxjs/toolkit';
import insight from './apps/insight';
export const store = configureStore({
  reducer: {
    insight,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export const AppDispatch = typeof store.dispatch;
export const RootState = typeof store.getState;
