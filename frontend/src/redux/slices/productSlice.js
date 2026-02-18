import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import API from "../../utils/api";

export const fetchProducts = createAsyncThunk("products/fetchAll", async (params, thunkAPI) => {
  try {
    const query = new URLSearchParams(params).toString();
    const { data } = await API.get(`/products?${query}`);
    return data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || "Failed to fetch products");
  }
});

export const fetchProductById = createAsyncThunk("products/fetchById", async (id, thunkAPI) => {
  try {
    const { data } = await API.get(`/products/${id}`);
    return data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || "Failed to fetch product");
  }
});

export const fetchFeaturedProducts = createAsyncThunk("products/fetchFeatured", async (_, thunkAPI) => {
  try {
    const { data } = await API.get("/products/featured");
    return data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || "Failed");
  }
});

export const createReview = createAsyncThunk("products/createReview", async ({ id, review }, thunkAPI) => {
  try {
    const { data } = await API.post(`/products/${id}/reviews`, review);
    return data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || "Failed to add review");
  }
});

const productSlice = createSlice({
  name: "products",
  initialState: {
    products: [],
    featuredProducts: [],
    selectedProduct: null,
    loading: false,
    error: null,
    page: 1,
    pages: 1,
    total: 0,
    filters: {
      keyword: "",
      category: "",
      minPrice: "",
      maxPrice: "",
      rating: "",
      sort: "",
    },
  },
  reducers: {
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    clearFilters: (state) => {
      state.filters = {
        keyword: "",
        category: "",
        minPrice: "",
        maxPrice: "",
        rating: "",
        sort: "",
      };
    },
    clearSelectedProduct: (state) => {
      state.selectedProduct = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload.products;
        state.page = action.payload.page;
        state.pages = action.payload.pages;
        state.total = action.payload.total;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchProductById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedProduct = action.payload;
      })
      .addCase(fetchProductById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchFeaturedProducts.fulfilled, (state, action) => {
        state.featuredProducts = action.payload;
      });
  },
});

export const { setFilters, clearFilters, clearSelectedProduct } = productSlice.actions;
export default productSlice.reducer;
