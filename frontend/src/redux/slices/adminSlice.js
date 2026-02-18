import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import API from "../../utils/api";

export const fetchDashboardStats = createAsyncThunk("admin/dashboard", async (_, thunkAPI) => {
  try {
    const { data } = await API.get("/admin/dashboard");
    return data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || "Failed");
  }
});

export const fetchAllOrders = createAsyncThunk("admin/orders", async (_, thunkAPI) => {
  try {
    const { data } = await API.get("/admin/orders");
    return data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || "Failed");
  }
});

export const fetchAllUsers = createAsyncThunk("admin/users", async (_, thunkAPI) => {
  try {
    const { data } = await API.get("/admin/users");
    return data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || "Failed");
  }
});

export const adminCreateProduct = createAsyncThunk("admin/createProduct", async (productData, thunkAPI) => {
  try {
    const { data } = await API.post("/admin/products", productData);
    return data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || "Failed");
  }
});

export const adminUpdateProduct = createAsyncThunk("admin/updateProduct", async ({ id, productData }, thunkAPI) => {
  try {
    const { data } = await API.put(`/admin/products/${id}`, productData);
    return data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || "Failed");
  }
});

export const adminDeleteProduct = createAsyncThunk("admin/deleteProduct", async (id, thunkAPI) => {
  try {
    await API.delete(`/admin/products/${id}`);
    return id;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || "Failed");
  }
});

export const adminUpdateOrderStatus = createAsyncThunk("admin/updateOrderStatus", async ({ id, status }, thunkAPI) => {
  try {
    const { data } = await API.put(`/admin/orders/${id}/status`, { status });
    return data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || "Failed");
  }
});

const adminSlice = createSlice({
  name: "admin",
  initialState: {
    stats: null,
    orders: [],
    users: [],
    loading: false,
    error: null,
    success: false,
  },
  reducers: {
    clearAdminSuccess: (state) => {
      state.success = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDashboardStats.pending, (state) => { state.loading = true; })
      .addCase(fetchDashboardStats.fulfilled, (state, action) => {
        state.loading = false;
        state.stats = action.payload;
      })
      .addCase(fetchDashboardStats.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchAllOrders.fulfilled, (state, action) => {
        state.orders = action.payload;
      })
      .addCase(fetchAllUsers.fulfilled, (state, action) => {
        state.users = action.payload;
      })
      .addCase(adminCreateProduct.fulfilled, (state) => {
        state.success = true;
      })
      .addCase(adminUpdateProduct.fulfilled, (state) => {
        state.success = true;
      })
      .addCase(adminDeleteProduct.fulfilled, (state, action) => {
        state.success = true;
      })
      .addCase(adminUpdateOrderStatus.fulfilled, (state, action) => {
        const index = state.orders.findIndex((o) => o._id === action.payload._id);
        if (index !== -1) state.orders[index] = action.payload;
      });
  },
});

export const { clearAdminSuccess } = adminSlice.actions;
export default adminSlice.reducer;
