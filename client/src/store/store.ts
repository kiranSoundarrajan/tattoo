import { configureStore } from '@reduxjs/toolkit';
import galleryReducer from '../store/slices/gallerySlice';
import artistReducer from '../store/slices/artistSlice';
import authReducer from '../store/slices/authSlice';
import uiReducer from '../store/slices/uiSlice';

export const store = configureStore({
  reducer: {
    gallery: galleryReducer,
    artists: artistReducer,
    auth: authReducer,
    ui: uiReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;