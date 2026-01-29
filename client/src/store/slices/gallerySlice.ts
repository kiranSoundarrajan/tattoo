// store/slices/gallerySlice.ts
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { galleryApi, GalleryItem } from '../../api/services';

interface GalleryState {
  items: GalleryItem[];
  featured: GalleryItem[];
  categories: string[];
  loading: boolean;
  error: string | null;
  selectedCategory: string;
  currentItem: GalleryItem | null;
}

const initialState: GalleryState = {
  items: [],
  featured: [],
  categories: [],
  loading: false,
  error: null,
  selectedCategory: 'all',
  currentItem: null,
};

// Async thunks
export const fetchGallery = createAsyncThunk(
  'gallery/fetchAll',
  async () => {
    const response = await galleryApi.getAll();
    return response;
  }
);

export const fetchGalleryByCategory = createAsyncThunk(
  'gallery/fetchByCategory',
  async (category: string) => {
    const response = await galleryApi.getByCategory(category);
    return response;
  }
);

export const fetchGalleryItem = createAsyncThunk(
  'gallery/fetchItem',
  async (id: string) => {
    const response = await galleryApi.getById(id);
    return response;
  }
);

const gallerySlice = createSlice({
  name: 'gallery',
  initialState,
  reducers: {
    setCategory: (state, action: PayloadAction<string>) => {
      state.selectedCategory = action.payload;
    },
    addGalleryItem: (state, action: PayloadAction<GalleryItem>) => {
      state.items.unshift(action.payload);
    },
    updateGalleryItem: (state, action: PayloadAction<GalleryItem>) => {
      const index = state.items.findIndex(item => item.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = action.payload;
      }
    },
    removeGalleryItem: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(item => item.id !== action.payload);
    },
    setCurrentItem: (state, action: PayloadAction<GalleryItem | null>) => {
      state.currentItem = action.payload;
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
        state.featured = action.payload.slice(0, 6);
        state.categories = [...new Set(action.payload.map((item: GalleryItem) => item.category))];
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
        state.error = action.error.message || 'Failed to fetch gallery by category';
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

export const { 
  setCategory, 
  addGalleryItem, 
  updateGalleryItem, 
  removeGalleryItem, 
  setCurrentItem, 
  clearCurrentItem 
} = gallerySlice.actions;

export default gallerySlice.reducer;