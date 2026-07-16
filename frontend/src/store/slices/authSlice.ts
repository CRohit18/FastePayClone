import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import {
  login as loginRequest,
  logout as logoutRequest,
  type AuthUser,
  type LoginPayload,
} from "../../api/authService";

const ACCESS_TOKEN_KEY = "accessToken";
const LEGACY_TOKEN_KEY = "token";
const USER_KEY = "authUser";

const getStoredToken = () => {
  return (
    localStorage.getItem(ACCESS_TOKEN_KEY) ??
    localStorage.getItem(LEGACY_TOKEN_KEY)
  );
};

const readStoredUser = (): AuthUser | null => {
  const rawUser = localStorage.getItem(USER_KEY);

  if (!rawUser) {
    return null;
  }

  try {
    return JSON.parse(rawUser) as AuthUser;
  } catch {
    localStorage.removeItem(USER_KEY);
    return null;
  }
};

const persistSession = (accessToken: string, user: AuthUser | null) => {
  localStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
  localStorage.setItem(LEGACY_TOKEN_KEY, accessToken);

  if (user) {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  }
};

const clearSessionStorage = () => {
  localStorage.removeItem(ACCESS_TOKEN_KEY);
  localStorage.removeItem(LEGACY_TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
};

export interface AuthState {
  user: AuthUser | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  isInitializing: boolean;
  loginStatus: "idle" | "loading" | "succeeded" | "failed";
  logoutStatus: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

const initialState: AuthState = {
  user: readStoredUser(),
  accessToken: getStoredToken(),
  isAuthenticated: Boolean(getStoredToken()),
  isInitializing: true,
  loginStatus: "idle",
  logoutStatus: "idle",
  error: null,
};

export const bootstrapAuth = createAsyncThunk(
  "auth/bootstrap",
  async () => {
    const accessToken = getStoredToken();
    const user = readStoredUser();

    return {
      accessToken,
      user,
    };
  },
);

export const login = createAsyncThunk(
  "auth/login",
  async (payload: LoginPayload, { rejectWithValue }) => {
    try {
      return await loginRequest(payload);
    } catch {
      return rejectWithValue("Invalid email or password. Please try again.");
    }
  },
);

export const logout = createAsyncThunk("auth/logout", async () => {
  try {
    await logoutRequest();
  } catch {
    // Ignore network errors and always clear local session.
  }
});

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setAuthSession: (
      state,
      action: PayloadAction<{ accessToken: string; user: AuthUser | null }>,
    ) => {
      const { accessToken, user } = action.payload;
      state.accessToken = accessToken;
      state.user = user;
      state.isAuthenticated = true;
      state.error = null;
      persistSession(accessToken, user);
    },
    clearAuthSession: (state) => {
      state.user = null;
      state.accessToken = null;
      state.isAuthenticated = false;
      state.error = null;
      state.loginStatus = "idle";
      state.logoutStatus = "idle";
      clearSessionStorage();
    },
    clearAuthError: (state) => {
      state.error = null;
      if (state.loginStatus === "failed") {
        state.loginStatus = "idle";
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(bootstrapAuth.pending, (state) => {
        state.isInitializing = true;
      })
      .addCase(bootstrapAuth.fulfilled, (state, action) => {
        state.isInitializing = false;
        state.error = null;

        const { accessToken, user } = action.payload;
        state.accessToken = accessToken;
        state.user = user;
        state.isAuthenticated = Boolean(accessToken);

        if (accessToken) {
          persistSession(accessToken, user);
        } else {
          clearSessionStorage();
        }
      })
      .addCase(bootstrapAuth.rejected, (state) => {
        state.isInitializing = false;
        state.error = null;
        state.user = null;
        state.accessToken = null;
        state.isAuthenticated = false;
        clearSessionStorage();
      })
      .addCase(login.pending, (state) => {
        state.loginStatus = "loading";
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loginStatus = "succeeded";
        state.user = action.payload.user;
        state.accessToken = action.payload.accessToken;
        state.isAuthenticated = true;
        state.error = null;
        persistSession(action.payload.accessToken, action.payload.user);
      })
      .addCase(login.rejected, (state, action) => {
        state.loginStatus = "failed";
        state.error =
          typeof action.payload === "string"
            ? action.payload
            : "Invalid email or password. Please try again.";
      })
      .addCase(logout.pending, (state) => {
        state.logoutStatus = "loading";
      })
      .addCase(logout.fulfilled, (state) => {
        state.logoutStatus = "succeeded";
        state.user = null;
        state.accessToken = null;
        state.isAuthenticated = false;
        state.error = null;
        clearSessionStorage();
      })
      .addCase(logout.rejected, (state) => {
        state.logoutStatus = "failed";
        state.user = null;
        state.accessToken = null;
        state.isAuthenticated = false;
        state.error = null;
        clearSessionStorage();
      });
  },
});

export const { setAuthSession, clearAuthSession, clearAuthError } =
  authSlice.actions;

export default authSlice.reducer;
