import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { authApi } from '../../api/authApi';
import { LoginCredentials, User } from '../../types';

interface AuthState {
  user: User | null;
  token: string | null;
  loading: boolean;
  initialized: boolean;
  error: string | null;
  isAuthenticated: boolean;
}

const readStoredUser = (): User | null => {
  try {
    const raw = localStorage.getItem('user');
    return raw ? (JSON.parse(raw) as User) : null;
  } catch {
    return null;
  }
};

const initialState: AuthState = {
  user: readStoredUser(),
  token: localStorage.getItem('token'),
  loading: false,
  initialized: false,
  error: null,
  isAuthenticated: !!localStorage.getItem('token'),
};

const persistSession = (token: string, user: User) => {
  localStorage.setItem('token', token);
  localStorage.setItem('user', JSON.stringify(user));
};

const clearSession = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};

export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async (credentials: LoginCredentials, { rejectWithValue }) => {
    try {
      const response = await authApi.userLogin(credentials);
      persistSession(response.token, response.user);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Login failed');
    }
  }
);

export const loginAdmin = createAsyncThunk(
  'auth/loginAdmin',
  async (credentials: LoginCredentials, { rejectWithValue }) => {
    try {
      const response = await authApi.adminLogin(credentials);
      persistSession(response.token, response.user);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Login failed');
    }
  }
);

export const loginSuperAdmin = createAsyncThunk(
  'auth/loginSuperAdmin',
  async (credentials: LoginCredentials, { rejectWithValue }) => {
    try {
      const response = await authApi.superAdminLogin(credentials);
      persistSession(response.token, response.user);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Super Admin login failed');
    }
  }
);

export const fetchCurrentUser = createAsyncThunk(
  'auth/fetchMe',
  async (_, { rejectWithValue }) => {
    try {
      const user = await authApi.getMe();
      localStorage.setItem('user', JSON.stringify(user));
      return user;
    } catch (error: any) {
      clearSession();
      return rejectWithValue(error.message || 'Session expired');
    }
  }
);

export const logout = createAsyncThunk('auth/logout', async () => {
  try {
    await authApi.logout();
  } catch {
    // Clear local session regardless of network outcome
  } finally {
    clearSession();
  }
  return null;
});

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    setUser: (state, action: PayloadAction<User>) => {
      state.user = action.payload;
      localStorage.setItem('user', JSON.stringify(action.payload));
    },
  },
  extraReducers: (builder) => {
    const handleLoginPending = (state: AuthState) => {
      state.loading = true;
      state.error = null;
    };
    const handleLoginFulfilled = (
      state: AuthState,
      action: PayloadAction<{ user: User; token: string }>
    ) => {
      state.loading = false;
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isAuthenticated = true;
      state.initialized = true;
      state.error = null;
    };
    const handleLoginRejected = (state: AuthState, action: any) => {
      state.loading = false;
      state.error = action.payload as string;
      state.isAuthenticated = false;
    };

    builder
      .addCase(loginUser.pending, handleLoginPending)
      .addCase(loginUser.fulfilled, handleLoginFulfilled)
      .addCase(loginUser.rejected, handleLoginRejected)
      .addCase(loginAdmin.pending, handleLoginPending)
      .addCase(loginAdmin.fulfilled, handleLoginFulfilled)
      .addCase(loginAdmin.rejected, handleLoginRejected)
      .addCase(loginSuperAdmin.pending, handleLoginPending)
      .addCase(loginSuperAdmin.fulfilled, handleLoginFulfilled)
      .addCase(loginSuperAdmin.rejected, handleLoginRejected)
      .addCase(fetchCurrentUser.fulfilled, (state, action) => {
        state.user = action.payload;
        state.isAuthenticated = true;
        state.initialized = true;
      })
      .addCase(fetchCurrentUser.rejected, (state) => {
        state.user = null;
        state.token = null;
        state.isAuthenticated = false;
        state.initialized = true;
      })
      .addCase(logout.fulfilled, (state) => {
        state.user = null;
        state.token = null;
        state.isAuthenticated = false;
        state.initialized = true;
        state.error = null;
      });
  },
});

export const { clearError, setUser } = authSlice.actions;
export default authSlice.reducer;
