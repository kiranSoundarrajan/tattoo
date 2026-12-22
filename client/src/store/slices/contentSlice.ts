import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { contentApi, servicesApi } from '../../api/services';
import { PageContentKey, ServiceItem, SiteContentBundle } from '../../types';

interface ContentState {
  content: SiteContentBundle | null;
  services: ServiceItem[];
  loading: boolean;
  loaded: boolean;
  error: string | null;
}

const initialState: ContentState = {
  content: null,
  services: [],
  loading: false,
  loaded: false,
  error: null,
};

export const fetchSiteContent = createAsyncThunk(
  'content/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      const [content, services] = await Promise.all([
        contentApi.getAll(),
        servicesApi.getAll(),
      ]);
      return { content, services };
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to load site content');
    }
  }
);

const contentSlice = createSlice({
  name: 'content',
  initialState,
  reducers: {
    setPageContentSection: <K extends PageContentKey>(
      state: ContentState,
      action: PayloadAction<{ key: K; data: SiteContentBundle[K] }>
    ) => {
      if (state.content) {
        state.content[action.payload.key] = action.payload.data;
      }
    },
    setServicesList: (state, action: PayloadAction<ServiceItem[]>) => {
      state.services = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSiteContent.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSiteContent.fulfilled, (state, action) => {
        state.loading = false;
        state.loaded = true;
        state.content = action.payload.content;
        state.services = action.payload.services;
      })
      .addCase(fetchSiteContent.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { setPageContentSection, setServicesList } = contentSlice.actions;
export default contentSlice.reducer;
