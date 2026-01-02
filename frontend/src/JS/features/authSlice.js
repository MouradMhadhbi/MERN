import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../api/axios";
//Action
// ---------------REGISTER--------------------
export const register = createAsyncThunk(
  "auth-register",
  async (newuser, thunkAPI) => {
    try {
      const result = await api.post("/auth/register", newuser);
      return { message: result.data.message };
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response.data.errors);
    }
  }
);
// ---------------LOGIN--------------------
export const login = createAsyncThunk(
  "auth-login",
  async ({ email, password, navigate }, thunkAPI) => {
    try {
      const result = await api.post("/auth/login", { email, password });
      const user = result.data.user;
      if (user.role.titre === "ADMIN") {
        navigate("/admin/dashboard");
      } else {
        navigate("/unauthorized");
      }
      return { user, message: result.data.message };
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response.data.errors);
    }
  }
);
// ---------------LOGOUT--------------------
export const logout = createAsyncThunk("auth-logout", async (navigate_, thunkAPI) => {
  try {
    const result = await api.post("/auth/logout");
    navigate_("/login");
    return { message: result.data.message };
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response.data.errors);
  }
});
//---------------CURRENT USER--------------------
export const current = createAsyncThunk("auth-current", async (_, thunkAPI) => {
  try {
    const result = await api.get("/auth/current_user");
    const user = result.data.user;
    return { user };
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response.data.errors);
  }
});
// -------------------------REDUCER(Slice)-----------------------
const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    loading: false,
    errors: null,
    success: null,
    initializing: true,
  },
  reducers: {
    //vider les erreurs aprés les avoir affichées
    clearError: (state) => {
      state.errors = null;
    },
    clearSuccess: (state) => {
      state.success = null;
    },
  },
  extraReducers: (builder) => {
    //REGISTER
    builder.addCase(register.pending, (state) => {
      state.loading = true;
      state.errors = null;
      state.success = null;
    });
    builder.addCase(register.fulfilled, (state, action) => {
      state.loading = false;
      state.success = action.payload.message;
    });
    builder.addCase(register.rejected, (state, action) => {
      state.loading = false;
      state.errors = action.payload;
    });
    //LOGIN
    builder.addCase(login.pending, (state) => {
      state.loading = true;
      state.errors = null;
      state.success = null;
    });
    builder.addCase(login.fulfilled, (state, action) => {
      state.loading = false;
      state.user = action.payload.user;
      state.success = action.payload.message;
    });
    builder.addCase(login.rejected, (state, action) => {
      state.loading = false;
      state.errors = action.payload;
    });
    //LOGOUT
    builder.addCase(logout.fulfilled, (state, action) => {
      state.loading = false;
      state.user = null;
      state.success = action.payload.message;
    });
    //CURRENT USER
    builder.addCase(current.pending, (state) => {
      state.initializing = true;
      state.errors = null;
    });
    builder.addCase(current.fulfilled, (state, action) => {
      state.initializing = false;
      state.user = action.payload.user;
    });
    builder.addCase(current.rejected, (state) => {
      state.initializing = false;
      state.user = null;
    });
  },
});
export const { clearError, clearSuccess } = authSlice.actions;
export default authSlice.reducer;
