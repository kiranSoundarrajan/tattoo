import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { artistsApi, Artist } from '../../api/services';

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

// Async thunks
export const fetchArtists = createAsyncThunk(
  'artists/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      return await artistsApi.getAll();
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchFeaturedArtists = createAsyncThunk(
  'artists/fetchFeatured',
  async (_, { rejectWithValue }) => {
    try {
      return await artistsApi.getFeatured();
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchArtistById = createAsyncThunk(
  'artists/fetchById',
  async (id: string, { rejectWithValue }) => {
    try {
      return await artistsApi.getById(id);
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

const artistSlice = createSlice({
  name: 'artists',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearCurrentArtist: (state) => {
      state.currentArtist = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch all artists
      .addCase(fetchArtists.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchArtists.fulfilled, (state, action) => {
        state.loading = false;
        state.artists = action.payload;
        state.featuredArtists = action.payload.filter(artist => artist.isFeatured);
      })
      .addCase(fetchArtists.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      
      // Fetch featured artists
      .addCase(fetchFeaturedArtists.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchFeaturedArtists.fulfilled, (state, action) => {
        state.loading = false;
        state.featuredArtists = action.payload;
      })
      .addCase(fetchFeaturedArtists.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      
      // Fetch artist by ID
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
      });
  },
});

export const { clearError, clearCurrentArtist } = artistSlice.actions;
export default artistSlice.reducer;