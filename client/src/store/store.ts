import { configureStore } from '@reduxjs/toolkit';
import galleryReducer from './slices/gallerySlice';
import artistReducer from './slices/artistSlice';
import authReducer from './slices/authSlice';
import uiReducer from './slices/uiSlice';
import contentReducer from './slices/contentSlice';

export const store = configureStore({
  reducer: {
    gallery: galleryReducer,
    artists: artistReducer,
    auth: authReducer,
    ui: uiReducer,
    content: contentReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
