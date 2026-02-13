// src/slices/productSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const baseUrl = import.meta.env.VITE_BASE_URL;
const apiPath = import.meta.env.VITE_API_PATH;

// 1. 取得產品列表
export const getProductsAsync = createAsyncThunk(
  "products/getProducts",
  async ({ page = 1, type = "client" } = {}, { rejectWithValue }) => {
    try {
      const url =
        type === "admin"
          ? `${baseUrl}/v2/api/${apiPath}/admin/products?page=${page}`
          : `${baseUrl}/v2/api/${apiPath}/products?page=${page}`;
      const res = await axios.get(url);
      return res.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "取得產品失敗");
    }
  },
);

// 2. 取得單一產品細節
export const getSingleProductAsync = createAsyncThunk(
  "products/getSingleProduct",
  async (id, { rejectWithValue }) => {
    try {
      const res = await axios.get(`${baseUrl}/v2/api/${apiPath}/product/${id}`);
      return res.data.product;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "取得產品細節失敗",
      );
    }
  },
);
// 3. 更新產品 (新增或編輯)
// payload: { data: productData, isNew: boolean }
export const updateProductAsync = createAsyncThunk(
  "products/updateProduct",
  async ({ data, isNew }, { rejectWithValue }) => {
    try {
      let method = isNew ? "post" : "put";
      let url = isNew
        ? `${baseUrl}/v2/api/${apiPath}/admin/product`
        : `${baseUrl}/v2/api/${apiPath}/admin/product/${data.id}`;

      await axios[method](url, { data });
      return isNew ? "產品新增成功" : "產品更新成功";
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "更新失敗");
    }
  },
);

// 4. 刪除產品
export const deleteProductAsync = createAsyncThunk(
  "products/deleteProduct",
  async (id, { rejectWithValue }) => {
    try {
      await axios.delete(`${baseUrl}/v2/api/${apiPath}/admin/product/${id}`);
      return "產品刪除成功";
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "刪除失敗");
    }
  },
);

const productSlice = createSlice({
  name: "products",
  initialState: {
    products: [],
    pagination: {},
    isLoading: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // 取得列表
      .addCase(getProductsAsync.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getProductsAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        state.products = action.payload.products;
        state.pagination = action.payload.pagination;
      })
      .addCase(getProductsAsync.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(getSingleProductAsync.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getSingleProductAsync.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(getSingleProductAsync.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(updateProductAsync.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(updateProductAsync.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(updateProductAsync.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(deleteProductAsync.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(deleteProductAsync.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(deleteProductAsync.rejected, (state) => {
        state.isLoading = false;
      });
  },
});

export default productSlice.reducer;
