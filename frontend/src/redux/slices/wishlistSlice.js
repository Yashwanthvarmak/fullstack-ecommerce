import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import API from "../../utils/api";

export const fetchWishlist = createAsyncThunk("wishlist/fetch", async (_, thunkAPI) => {
  try {
    const { data } = await API.get("/wishlist");
    return data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || "Failed");
  }
});

export const addToWishlist = createAsyncThunk("wishlist/add", async (productId, thunkAPI) => {
  try {
    const { data } = await API.post("/wishlist/add", { productId });
    return data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || "Failed");
  }
});

export const removeFromWishlist = createAsyncThunk("wishlist/remove", async (productId, thunkAPI) => {
  try {
    const { data } = await API.delete(`/wishlist/${productId}`);
    return data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || "Failed");
  }
});

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState: {
    products: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchWishlist.fulfilled, (state, action) => {
        state.products = action.payload.products || [];
      })
      .addCase(addToWishlist.fulfilled, (state, action) => {
        state.products = action.payload.products || [];
      })
      .addCase(removeFromWishlist.fulfilled, (state, action) => {
        state.products = action.payload.products || [];
      });
  },
});

export default wishlistSlice.reducer;
