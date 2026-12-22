import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { artistsApi } from '../../api/services';
import { Artist } from '../../types';

interface ArtistState {
  artists: Artist[];
  featuredArtists: Artist[];
  currentArtist: Artist | null;
  loading: boolean;
  error: string | null;
}

const initialState: ArtistState = {
  artists: [],
  featuredArtists: [],
  currentArtist: null,
  loading: false,
  error: null,
};

export const fetchArtists = createAsyncThunk(
  'artists/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      return await artistsApi.getAll();
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to fetch artists');
    }
  }
);

export const fetchFeaturedArtists = createAsyncThunk(
  'artists/fetchFeatured',
  async (_, { rejectWithValue }) => {
    try {
      return await artistsApi.getFeatured();
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to fetch featured artists');
    }
  }
);

export const fetchArtistById = createAsyncThunk(
  'artists/fetchById',
  async (id: string, { rejectWithValue }) => {
    try {
      return await artistsApi.getById(id);
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to fetch artist');
    }
  }
);

const artistSlice = createSlice({
  name: 'artists',
  initialState,
  reducers: {
    clearCurrentArtist: (state) => {
      state.currentArtist = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchArtists.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchArtists.fulfilled, (state, action) => {
        state.loading = false;
        state.artists = action.payload;
        state.featuredArtists = action.payload.filter((a) => a.isFeatured);
      })
      .addCase(fetchArtists.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(fetchFeaturedArtists.fulfilled, (state, action) => {
        state.featuredArtists = action.payload;
      })
      .addCase(fetchArtistById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchArtistById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentArtist = action.payload;
      })
      .addCase(fetchArtistById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
        state.currentArtist = null;
      });
  },
});

export const { clearCurrentArtist } = artistSlice.actions;
export default artistSlice.reducer;
