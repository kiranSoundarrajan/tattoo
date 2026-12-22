import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { galleryApi } from '../../api/services';
import { GalleryItem, GalleryState } from '../../types';

const initialState: GalleryState = {
  items: [],
  featured: [],
  categories: [],
  loading: false,
  error: null,
  selectedCategory: 'all',
  currentItem: null,
};

export const fetchGallery = createAsyncThunk(
  'gallery/fetchAll',
  async (params?: { category?: string; search?: string; artistId?: string }) => {
    return await galleryApi.getAll(params);
  }
);

export const fetchGalleryByCategory = createAsyncThunk(
  'gallery/fetchByCategory',
  async (category: string) => {
    return await galleryApi.getByCategory(category);
  }
);

export const fetchGalleryItem = createAsyncThunk(
  'gallery/fetchItem',
  async (id: string) => {
    return await galleryApi.getById(id);
  }
);

const gallerySlice = createSlice({
  name: 'gallery',
  initialState,
  reducers: {
    setCategory: (state, action: PayloadAction<string>) => {
      state.selectedCategory = action.payload;
    },
    clearCurrentItem: (state) => {
      state.currentItem = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchGallery.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchGallery.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
        state.featured = action.payload.slice(0, 8);
        state.categories = Array.from(
          new Set(action.payload.map((item: GalleryItem) => item.category))
        );
      })
      .addCase(fetchGallery.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch gallery';
      })
      .addCase(fetchGalleryByCategory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchGalleryByCategory.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchGalleryByCategory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch category';
      })
      .addCase(fetchGalleryItem.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchGalleryItem.fulfilled, (state, action) => {
        state.loading = false;
        state.currentItem = action.payload;
      })
      .addCase(fetchGalleryItem.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch gallery item';
      });
  },
});

export const { setCategory, clearCurrentItem } = gallerySlice.actions;
export default gallerySlice.reducer;
