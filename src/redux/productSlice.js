import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchAllProducts } from "../api/products";
import { STORAGE_KEYS } from "../constants";

/* =========================
   Helpers (Safe localStorage)
========================= */
const getStorage = (key) => {
  try {
    const value = localStorage.getItem(key);
    return value ?? "";
  } catch {
    return "";
  }
};

const setStorage = (key, value) => {
  try {
    localStorage.setItem(key, value ?? "");
  } catch {}
};

/* =========================
   Async Thunk
========================= */
export const fetchProducts = createAsyncThunk(
  "products/fetch",
  async (_, { rejectWithValue }) => {
    try {
      const data = await fetchAllProducts();
      return data.products;
    } catch (error) {
      return rejectWithValue(
        error?.message || "Failed to load products"
      );
    }
  }
);

/* =========================
   Slice
========================= */
const productSlice = createSlice({
  name: "products",

  initialState: {
    items: [],
    loading: false,
    error: null,
    search: getStorage(STORAGE_KEYS.SEARCH),
    category: getStorage(STORAGE_KEYS.CATEGORY),
    size: getStorage(STORAGE_KEYS.SIZE),
  },

  reducers: {
    setSearch: (state, action) => {
      const value = action.payload?.trim() || "";
      state.search = value;
      setStorage(STORAGE_KEYS.SEARCH, value);
    },

    setCategory: (state, action) => {
      const value = action.payload || "";
      state.category = value;
      setStorage(STORAGE_KEYS.CATEGORY, value);
    },

    setSize: (state, action) => {
      const value = action.payload || "";
      state.size = value;
      setStorage(STORAGE_KEYS.SIZE, value);
    },

    // Bonus (clean reset)
    resetFilters: (state) => {
      state.search = "";
      state.category = "";
      state.size = "";

      setStorage(STORAGE_KEYS.SEARCH, "");
      setStorage(STORAGE_KEYS.CATEGORY, "");
      setStorage(STORAGE_KEYS.SIZE, "");
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.items = action.payload || [];
        state.loading = false;
      })

      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload || "Unable to fetch products. Please try again.";
      });
  },
});

export const {
  setSearch,
  setCategory,
  setSize,
  resetFilters,
} = productSlice.actions;

export default productSlice.reducer;